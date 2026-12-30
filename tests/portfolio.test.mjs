/* 실행: npm test. 브라우저 대신 필요한 만큼만 흉내 낸 DOM 으로 장면 플레이어의 불러오기를 확인한다 */
import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { afterEach, beforeEach, mock, test } from 'node:test'
import { readHash } from '../src/hash.ts'
import { untouched } from '../scripts/room-sync.mjs'
import { readFileSync } from 'node:fs'

test('해시: 정상 값과 해석할 수 없는 값', () => {
  for (const [hash, want] of [['', ''], ['#', ''], ['#gravit', 'gravit'], ['#about', 'about'], ['#%ED%95%9C%EA%B8%80', '한글'], ['#한글', '한글'],
    ['#100%', ''], ['#%', ''], ['#%ZZ', ''], ['#%E0%A4', '']]) assert.equal(readHash(hash), want, hash)
})

test('동기화: 만든 그대로인 파일과 직접 고친 파일을 구분한다', () => {
  const code = 'export const a = 1\n'
  const made = `/*\n * sha256: ${createHash('sha256').update(code).digest('hex')}\n */\n${code}`
  assert.equal(untouched(made), true)
  assert.equal(untouched(made.replace(/\n/g, '\r\n')), true)
  assert.equal(untouched(made + '// 고침'), false)
  assert.equal(untouched(code), false)
})

/* ── 장면 플레이어 ── */

let requests, reply, scene
const flush = async () => { for (let i = 0; i < 30; i++) await Promise.resolve() }
const later = async (ms) => { mock.timers.tick(ms); await flush() }
const count = (part) => requests.filter((u) => u.includes(part)).length

class Node extends EventTarget {
  constructor(tag) {
    super()
    const names = new Set()
    Object.assign(this, { tag, kids: [], dataset: {}, style: { setProperty() {} }, readyState: 0, paused: true, error: null, naturalWidth: 0 })
    this.classList = { add: (c) => names.add(c), remove: (c) => names.delete(c), contains: (c) => names.has(c) }
  }
  append(...k) { this.kids.push(...k) }
  remove() {}
  setAttribute() {}
  removeAttribute(k) { this[k] = ''; this.error = null }
  querySelector() { return this.kids.find((k) => k.classList.contains('on')) ?? null }
  getContext() { return new Proxy({}, { get: () => () => ({ addColorStop() {} }) }) }
  load() { this.error = null }
  pause() { this.paused = true }
  play() { requests.push(this.src); this.paused = false; return Promise.resolve() }
  requestVideoFrameCallback() { return 1 }
  cancelVideoFrameCallback() {}
  async decode() {
    const src = this.src
    requests.push(src)
    await reply(src)
    this.naturalWidth = 1280
  }
}

beforeEach(() => {
  mock.timers.enable({ apis: ['setTimeout'] })
  requests = []
  reply = async () => {}
  Object.assign(globalThis, {
    document: Object.assign(new EventTarget(), { hidden: false, createElement: (t) => new Node(t) }),
    matchMedia: (q) => Object.assign(new EventTarget(), { matches: !q.includes('reduce') }),
    Image: class extends Node { constructor() { super('img') } },
    IntersectionObserver: class { observe() {} disconnect() {} },
    requestAnimationFrame: () => 1,
    cancelAnimationFrame() {},
  })
})
afterEach(() => { scene?.destroy(); scene = undefined; mock.timers.reset() })

const open = async () => {
  const { RoomScene } = await import('../src/room/scene.ts')
  scene = new RoomScene(new Node('div'), { scene: 'a', theme: 'day', base: '', intro: false })
  await flush()
  return scene
}
const canvasOn = () => scene.canvas.classList.contains('on')

test('포즈: 모두 받으면 한 번씩만 요청하고 그림으로 대기한다', async () => {
  await open()
  assert.equal(scene.pose, 'ready')
  assert.ok(canvasOn())
  assert.equal(count('a-day-7.webp'), 1)
  void scene.loadPoses(); void scene.loadPoses()
  await flush()
  assert.equal(count('a-day-7.webp'), 1)
})

test('포즈: 한 장이 실패하면 그 장만 다시 받아 복구한다', async () => {
  let n = 0
  reply = async (u) => { if (u === 'a-day-7.webp' && !n++) throw new Error('network') }
  await open()
  assert.equal(scene.pose, 'loading')
  assert.equal(scene.poses.length, 0)
  await later(500)
  assert.equal(scene.pose, 'ready')
  assert.ok(canvasOn())
  assert.equal(count('a-day-7.webp'), 2)
  assert.equal(count('a-day-8.webp'), 1)
})

test('포즈: 계속 실패하면 세 번에서 멈추고 반복 영상으로 대기한다', async () => {
  reply = async (u) => { if (u === 'a-day-7.webp') throw new Error('network') }
  await open()
  await later(500); await later(1500); await later(60000)
  assert.equal(scene.pose, 'failed')
  assert.equal(count('a-day-7.webp'), 3)
  assert.equal(count('a-day-idle.mp4'), 1)
  assert.ok(!canvasOn())
})

test('그림이 모두 실패하면 기다리지 않고 반복 영상으로 넘어간다', async () => {
  reply = async () => { throw new Error('network') }
  await open()
  assert.equal(scene.pose, 'failed')
  assert.equal(count('a-day-idle.mp4'), 1)
})

test('테마 전환: 늦게 끝난 이전 요청은 성공해도 실패해도 새 테마를 건드리지 않는다', async () => {
  for (const fail of [false, true]) {
    const waiting = []
    reply = (u) => (/a-day-[1-9]/.test(u) ? new Promise((ok, no) => waiting.push(fail ? no : ok)) : Promise.resolve())
    await open()
    assert.equal(scene.pose, 'loading')
    scene.setTheme('night')
    await flush()
    assert.equal(scene.pose, 'ready')
    const night = scene.poses
    waiting.forEach((f) => f(new Error('late')))
    await flush(); await later(5000)
    assert.equal(scene.pose, 'ready')
    assert.equal(scene.poses, night)
    assert.ok(scene.poses.every((m) => m.src.includes('night')))
    assert.equal(count('a-day-7.webp'), 1)
    scene.destroy(); requests = []
  }
})

test('destroy 뒤에는 다시 시도하지 않는다', async () => {
  reply = async (u) => { if (u === 'a-day-7.webp') throw new Error('network') }
  await open()
  scene.destroy()
  const n = requests.length
  await later(60000)
  assert.equal(requests.length, n)
})

test('본편을 받지 못하면 대기로 넘어가고, 직접 재생하면 다시 받는다', async () => {
  await open()
  void scene.play(0)
  scene.intro.error = {}
  scene.intro.dispatchEvent(new Event('error'))
  await flush()
  assert.equal(scene.state, 'rest')
  let loads = 0
  Object.defineProperty(scene.intro, 'src', { get: () => 'a-day-intro.mp4', set() { loads++ } })
  void scene.play(0)
  assert.equal(loads, 1)
})

/* ── 반복 영상 ── */

const breakLoop = () => { scene.loop.error = { code: 3 }; scene.loop.dispatchEvent(new Event('error')) }
/** 포즈가 모두 실패해 반복 영상으로 대기하는 상태 */
const looping = async () => {
  reply = async (u) => { if (/-day-[1-9]/.test(u)) throw new Error('network') }
  await open()
  await later(500); await later(1500)
  assert.equal(scene.pose, 'failed')
  assert.equal(scene.state, 'rest')
  scene.loop.classList.add('on')
}

test('반복 영상: 재생 도중 깨지면 정지 그림으로 바꾸고, 직접 재생하면 다시 받는다', async () => {
  await looping()
  const seen = []
  scene.o.onChange = (s) => seen.push(s.state)
  breakLoop()
  await flush()
  assert.deepEqual(seen, ['still'])
  assert.ok(!scene.loop.classList.contains('on'))
  const n = count('a-day-idle.mp4')
  await later(60000)
  assert.equal(count('a-day-idle.mp4'), n) // 스스로 되풀이하지 않는다
  scene.toggle()
  assert.equal(scene.state, 'intro')
  scene.pose = 'failed'
  scene.settle()
  await flush()
  assert.equal(scene.state, 'rest')
  assert.equal(scene.loop.error, null)
  assert.equal(count('a-day-idle.mp4'), n + 1)
})

test('반복 영상: 멈춰 둔 사이에 깨져도 재생 버튼 상태가 맞는다', async () => {
  await looping()
  scene.toggle()
  let last
  scene.o.onChange = (s) => { last = s }
  breakLoop()
  await flush()
  assert.deepEqual(last, { state: 'still', paused: false })
})

test('반복 영상: 정지 그림도 받지 못하면 보이던 그림을 남긴다', async () => {
  await looping()
  const before = scene.poster.src
  reply = async () => { throw new Error('network') }
  breakLoop()
  await flush()
  assert.equal(scene.state, 'still')
  assert.equal(scene.poster.src, before)
  assert.ok(scene.poster.naturalWidth > 0)
  assert.ok(!scene.loop.classList.contains('on'))
})

test('반복 영상: 걷어 낸 영상, 이전 테마 영상, 본편 중의 오류는 화면을 바꾸지 않는다', async () => {
  await looping()
  scene.unload(scene.loop)
  scene.loop.dispatchEvent(new Event('error')) // unload 뒤에는 error 가 비어 있다
  assert.equal(scene.state, 'rest')

  scene.rest()
  let go
  reply = () => new Promise((ok) => { go = ok })
  scene.setTheme('night')
  breakLoop() // 새 그림을 기다리는 동안 이전 테마 영상이 깨짐
  assert.equal(scene.state, 'rest')
  reply = async () => {}
  go(); await flush(); go(); await flush()
  assert.equal(scene.pose, 'ready')
  assert.ok(scene.poster.src.includes('night'))

  void scene.play(0)
  scene.prepareLoop()
  breakLoop()
  assert.equal(scene.state, 'intro')

  scene.rest()
  scene.destroy()
  breakLoop()
  assert.equal(scene.state, 'rest')
})

/* ── 링크 공유 정보 ── */

test('index.html: 대표 주소와 공유 정보가 하나씩 있고 그림이 1200x630 이다', () => {
  const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8')
  const site = 'https://wol20670.github.io/'
  const tag = (re) => { const m = [...html.matchAll(re)]; assert.equal(m.length, 1, String(re)); return m[0][1] }
  const meta = (k) => tag(new RegExp(`<meta (?:name|property)="${k}" content="([^"]+)"`, 'g'))
  assert.equal(tag(/<link rel="canonical" href="([^"]+)"/g), site)
  assert.equal(meta('og:url'), site)
  assert.equal(meta('og:title'), tag(/<title>([^<]+)</g))
  assert.equal(meta('og:description'), meta('description'))
  for (const k of ['og:type', 'og:locale', 'og:image:alt', 'twitter:card', 'twitter:title', 'twitter:description']) meta(k)
  assert.equal(meta('twitter:image'), meta('og:image'))
  assert.ok(meta('og:image').startsWith(site))
  const jpg = readFileSync(new URL(`../public/${meta('og:image').slice(site.length)}`, import.meta.url))
  const at = [0xc0, 0xc2].map((m) => jpg.indexOf(Buffer.from([0xff, m, 0, 17, 8]))).find((i) => i > 0)
  assert.deepEqual([jpg.readUInt16BE(at + 7), jpg.readUInt16BE(at + 5)], [+meta('og:image:width'), +meta('og:image:height')])
})
