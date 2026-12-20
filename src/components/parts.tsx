import { useEffect, useRef, useState } from 'react'
import type { Architecture, Category, CheckState, Shot } from '../data/types'

export const categoryLabel: Record<Category, string> = {
  team: '팀 프로젝트',
  personal: '개인 프로젝트',
  capstone: '교내 캡스톤',
}

export const kindLabel: Record<Shot['kind'], string> = {
  real: '실제 앱 화면',
  masked: '실사용 데이터 · 이름·학교 가림',
  demo: 'mock 데이터 화면',
  diagram: '도식',
}

export const stateLabel: Record<CheckState, string> = {
  verified: '확인됨',
  partial: '조건부',
  open: '미확인 · 없음',
}

export const pad = (n: number) => String(n).padStart(2, '0')

/** 브라우저 프레임 안의 실제 화면. 불러오지 못하면 대체 텍스트를 그 자리에 보여 준다 */
export function Frame({ shot, eager }: { shot: Shot; eager?: boolean }) {
  const [failed, setFailed] = useState(false)
  return (
    <div className="frame">
      <div className="frame-bar" aria-hidden="true"><i /><i /><i /></div>
      {failed ? (
        <div className="frame-missing" role="img" aria-label={shot.alt}>{shot.alt}</div>
      ) : (
        <img src={shot.src} alt={shot.alt} loading={eager ? 'eager' : 'lazy'} decoding="async" onError={() => setFailed(true)} />
      )}
    </div>
  )
}

/** 큰 화면 하나 + 썸네일 줄. 화면을 누르면 확대 보기(dialog) */
export function Gallery({ shots }: { shots: Shot[] }) {
  const [i, setI] = useState(0)
  const dlg = useRef<HTMLDialogElement>(null)
  const go = (d: number) => setI((v) => (v + d + shots.length) % shots.length)
  const keys = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); go(1) }
    if (e.key === 'ArrowLeft') { e.preventDefault(); go(-1) }
  }
  const s = shots[i]
  return (
    <div className="gallery" onKeyDown={keys}>
      <div className="stage" onClick={() => dlg.current?.showModal()}>
        {shots.map((sh, n) => (
          <div className={`stage-item${n === i ? ' on' : ''}`} key={sh.src} aria-hidden={n !== i}>
            <Frame shot={sh} eager={n === 0} />
          </div>
        ))}
      </div>
      <div className="gallery-foot">
        <p className="caption" aria-live="polite">
          <span className="kind">{s.badge ?? kindLabel[s.kind]}</span>
          <span>{s.caption}</span>
        </p>
        <div className="gallery-nav">
          {shots.length > 1 && <>
            <button type="button" className="icon-btn" onClick={() => go(-1)} aria-label="이전 화면">←</button>
            <span className="mono">{pad(i + 1)} / {pad(shots.length)}</span>
            <button type="button" className="icon-btn" onClick={() => go(1)} aria-label="다음 화면">→</button>
          </>}
          <button type="button" className="icon-btn" onClick={() => dlg.current?.showModal()} aria-label="확대 보기" title="확대 보기">
            <svg viewBox="0 0 16 16" width="15" height="15" aria-hidden="true"><path d="M2 6V2h4M14 6V2h-4M2 10v4h4M14 10v4h-4" fill="none" stroke="currentColor" strokeWidth="1.5" /></svg>
          </button>
        </div>
      </div>
      {shots.length > 1 && (
        <div className="thumbs" role="group" aria-label="화면 선택">
          {shots.map((sh, n) => (
            <button type="button" key={sh.src} className={n === i ? 'on' : undefined} aria-pressed={n === i} onClick={() => setI(n)} aria-label={sh.caption}>
              <img src={sh.src} alt="" loading="lazy" decoding="async" />
            </button>
          ))}
        </div>
      )}
      <dialog ref={dlg} className="lightbox" aria-label="화면 확대 보기" onClick={(e) => { if (e.target === dlg.current) dlg.current.close() }} onKeyDown={keys}>
        <img src={s.src} alt={s.alt} />
        <p className="lb-cap">{s.caption}</p>
        <div className="lb-nav">
          {shots.length > 1 && <button type="button" className="icon-btn" onClick={() => go(-1)} aria-label="이전 화면">←</button>}
          {shots.length > 1 && <button type="button" className="icon-btn" onClick={() => go(1)} aria-label="다음 화면">→</button>}
          <button type="button" className="icon-btn" onClick={() => dlg.current?.close()} aria-label="닫기">✕</button>
        </div>
      </dialog>
    </div>
  )
}

/** 레인 도식. '!'로 시작하는 노드는 직접 담당 영역으로 강조 */
export function ArchDiagram({ a, label, mini }: { a: Architecture; label: string; mini?: boolean }) {
  return (
    <figure className={`arch${mini ? ' mini' : ''}`} aria-label={`${label} 시스템 구조`}>
      <div className="lanes">
        {a.lanes.map((lane, i) => (
          <div className="lane-wrap" key={lane.label}>
            <div className="lane">
              <p className="lane-h">{lane.label}</p>
              <ul>
                {lane.nodes.map((n) => {
                  const mine = n.startsWith('!')
                  return <li key={n} className={mine ? 'mine' : undefined}>{mine ? n.slice(1) : n}</li>
                })}
              </ul>
            </div>
            {i < a.edges.length && (
              <div className="edge" aria-hidden="true"><span>{a.edges[i]}</span></div>
            )}
          </div>
        ))}
      </div>
      {!mini && (
        <figcaption>
          <span className="legend"><i className="mine-dot" />직접 담당</span> {a.caption}
        </figcaption>
      )}
    </figure>
  )
}

// 테마: 첫 방문은 다크. index.html의 인라인 스크립트가 그리기 전에 저장된 값을 적용한다.
type Theme = 'dark' | 'light'
const KEY = 'portfolio-theme'
const current = (): Theme => (document.documentElement.dataset.ui === 'light' ? 'light' : 'dark')

export function ThemeToggle() {
  const [t, setT] = useState<Theme>(current)
  useEffect(() => { document.documentElement.dataset.ui = t }, [t])
  const flip = () => {
    const next: Theme = t === 'dark' ? 'light' : 'dark'
    const root = document.documentElement
    root.classList.add('theming')
    setT(next)
    try { localStorage.setItem(KEY, next) } catch { /* 저장소가 막힌 환경: 이번 방문에만 적용 */ }
    setTimeout(() => root.classList.remove('theming'), 260)
  }
  return (
    <button type="button" className="icon-btn theme" onClick={flip} aria-pressed={t === 'dark'} aria-label="다크 테마" title={t === 'dark' ? '라이트 테마로 전환' : '다크 테마로 전환'}>
      {t === 'dark' ? (
        <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true"><path d="M13.5 9.6A5.6 5.6 0 0 1 6.4 2.5a5.6 5.6 0 1 0 7.1 7.1Z" fill="currentColor" /></svg>
      ) : (
        <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true"><circle cx="8" cy="8" r="3" fill="currentColor" /><path d="M8 1v2M8 13v2M1 8h2M13 8h2M3 3l1.4 1.4M11.6 11.6 13 13M3 13l1.4-1.4M11.6 4.4 13 3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" /></svg>
      )}
    </button>
  )
}
