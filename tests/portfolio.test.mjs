/* 실행: npm test. 브라우저 대신 필요한 만큼만 흉내 낸 DOM 으로 장면 플레이어의 불러오기를 확인한다 */
import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { afterEach, beforeEach, mock, test } from 'node:test'
import { readHash } from '../src/hash.ts'
import { untouched } from '../scripts/room-sync.mjs'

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
  removeAttribute(k) { this[k] = '' }
  querySelector() { return this.kids.find((k) => k.classList.contains('on')) ?? null }
  getContext() { return new Proxy({}, { get: () => () => ({ addColorStop() {} }) }) }
  load() {}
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
