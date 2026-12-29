import { blogUrl } from './links'

// 홈 본편을 재생할 때: 블로그에서 건너왔거나, 이 탭에서 홈을 처음 열었을 때.
// 새로고침, 뒤로 가기, 상세에서 돌아온 경우에는 대기 장면부터 보여 준다.
const SEEN = 'room-seen-portfolio'
let used = false

export function takeHomeIntro(): boolean {
  if (used) return false
  used = true
  const nav = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming | undefined
  let seen = false
  try {
    seen = sessionStorage.getItem(SEEN) === '1'
    sessionStorage.setItem(SEEN, '1')
  } catch { /* 저장소가 막혀 있으면 처음 방문으로 본다 */ }
  if (nav && nav.type !== 'navigate') return false
  return !seen || fromBlog()
}

function fromBlog(): boolean {
  if (!document.referrer) return false
  const from = new URL(document.referrer)
  const blog = new URL(blogUrl, location.href)
  // 출처가 다르면 브라우저가 경로를 지우므로 출처만 비교한다
  return from.origin === blog.origin && (from.origin !== location.origin || from.pathname.startsWith(blog.pathname))
}
