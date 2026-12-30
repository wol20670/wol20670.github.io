/*
 * src/room/scene.ts 로 블로그의 assets/js/room-scene.js 를 만든다.
 *
 *   npm run room:check             두 파일이 맞는지 확인만 한다. 다르면 종료 코드 1
 *   npm run room:sync              블로그 파일을 새로 쓴다
 *   npm run room:sync -- <폴더>    블로그가 옆 폴더(../my-blog)에 없을 때 위치를 알려 준다. check 도 같다
 *
 * 일반 빌드와 배포에서는 쓰지 않으므로 두 저장소는 따로 빌드된다.
 * 블로그 파일을 직접 고친 채 커밋하지 않았다면 덮어쓰지 않고 멈춘다. 버려도 되면 --force 를 붙인다.
 */
import { execFileSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = fileURLToPath(new URL('..', import.meta.url))
const TARGET = 'assets/js/room-scene.js'
const lf = (s) => s.replace(/\r\n/g, '\n')
const sha = (s) => createHash('sha256').update(s).digest('hex')

/** 머리말의 sha256 은 그 아래 코드의 값이다. 블로그 테스트가 직접 고친 흔적을 이 값으로 찾는다 */
const header = (code) => `/*
 * 자동으로 만든 파일이므로 직접 고치지 않는다.
 * 원본: 포트폴리오 저장소 wol20670/wol20670.github.io 의 src/room/scene.ts
 * 다시 만들기: 포트폴리오 저장소에서 npm run room:sync
 * sha256: ${sha(code)}
 */
`

export function build() {
  const out = mkdtempSync(join(tmpdir(), 'room-'))
  try {
    execFileSync(process.execPath, [
      join(root, 'node_modules/typescript/bin/tsc'), join(root, 'src/room/scene.ts'), '--ignoreConfig',
      '--target', 'ES2022', '--module', 'ESNext', '--lib', 'ES2022,DOM,DOM.Iterable', '--types', '',
      '--strict', '--noEmitOnError', '--newLine', 'lf', '--outDir', out,
    ], { stdio: 'inherit' })
    const code = lf(readFileSync(join(out, 'scene.js'), 'utf8'))
    if (/^\s*import\b/m.test(code)) throw new Error('scene.ts 는 블로그에서 단독으로 쓰므로 다른 파일을 import 할 수 없습니다.')
    return header(code) + code
  } finally {
    rmSync(out, { recursive: true, force: true })
  }
}

/** 사람이 고치지 않은, 이 스크립트가 만든 그대로인지 */
export function untouched(text) {
  const [, hash, code] = /^\/\*[\s\S]*?sha256: (\w+)\n \*\/\n([\s\S]*)$/.exec(lf(text)) ?? []
  return hash !== undefined && hash === sha(code)
}

function main([command, ...rest]) {
  const force = rest.includes('--force')
  const blog = resolve(root, rest.find((a) => !a.startsWith('--')) ?? '../my-blog')
  const file = join(blog, TARGET)
  if (!existsSync(file)) throw new Error(`블로그 파일을 찾지 못했습니다: ${file}`)

  const made = build()
  const now = lf(readFileSync(file, 'utf8'))
  if (now === made) { console.log(`일치합니다: ${file}`); return }
  if (command === 'check') throw new Error(`scene.ts 와 다릅니다: ${file}\nnpm run room:sync 로 맞춘 뒤 블로그 저장소에서도 커밋하세요.`)
  if (command !== 'sync') throw new Error('사용법: node scripts/room-sync.mjs <check|sync> [블로그 폴더] [--force]')

  const dirty = execFileSync('git', ['-C', blog, 'status', '--porcelain', '--', TARGET], { encoding: 'utf8' }).trim()
  if (dirty && !untouched(now) && !force) throw new Error(`커밋하지 않은 수정이 있어 덮어쓰지 않았습니다: ${file}\n필요한 내용은 scene.ts 로 옮기고, 버려도 되면 --force 를 붙이세요.`)
  writeFileSync(file, made)
  console.log(`새로 썼습니다: ${file}\n블로그 저장소에서도 확인하고 커밋하세요.`)
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  try { main(process.argv.slice(2)) } catch (e) { console.error(e.message); process.exitCode = 1 }
}
