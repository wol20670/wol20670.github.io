import { useSyncExternalStore } from 'react'

// 블로그(Chirpy)와 같은 'theme' 키를 쓴다. 두 사이트는 운영 출처가 같아서 고른 값이 함께 적용된다.
// 저장된 값이 없으면 시스템 설정을 따른다. 첫 적용은 index.html 의 인라인 스크립트가 맡는다.
export type Theme = 'dark' | 'light'
const KEY = 'theme'
const system = matchMedia('(prefers-color-scheme: dark)')
const listeners = new Set<() => void>()

const saved = (): Theme | null => {
  try {
    const v = localStorage.getItem(KEY)
    return v === 'light' || v === 'dark' ? v : null
  } catch { return null }
}
const read = (): Theme => (document.documentElement.dataset.ui === 'light' ? 'light' : 'dark')

function apply(t: Theme) {
  if (t === read()) return
  document.documentElement.dataset.ui = t
  listeners.forEach((f) => f())
}

export function chooseTheme(t: Theme) {
  try { localStorage.setItem(KEY, t) } catch { /* 저장소가 막힌 환경: 이번 방문에만 적용 */ }
  apply(t)
}

const follow = () => apply(saved() ?? (system.matches ? 'dark' : 'light'))
system.addEventListener('change', follow)
addEventListener('storage', (e) => { if (e.key === KEY || e.key === null) follow() })
addEventListener('pageshow', (e) => { if (e.persisted) follow() }) // 블로그에서 뒤로 왔을 때

export const useTheme = () => useSyncExternalStore((f) => { listeners.add(f); return () => { listeners.delete(f) } }, read)
