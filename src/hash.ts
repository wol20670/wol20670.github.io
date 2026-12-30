/** 주소의 해시를 읽는다. `#100%`처럼 해석할 수 없는 값은 빈 해시로 보고 홈을 그린다 */
export function readHash(hash = location.hash): string {
  try { return decodeURIComponent(hash.slice(1)) } catch { return '' }
}
