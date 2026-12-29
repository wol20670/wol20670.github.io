import { Fragment, useRef, useState } from 'react'
import { chooseTheme, useTheme } from '../room/theme'
import { Moon, Sun } from './icons'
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
      <dialog ref={dlg} className="lightbox" aria-label="화면 확대 보기" onClick={(e) => { if (e.target === dlg.current) dlg.current.close() }}>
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

/** 연결 이름을 단어 단위로만 줄바꿈한다. '·'와 '+'는 앞 단어에 붙인다 */
const edgeWords = (t: string) => t.replace(/ ([·+])/g, '\u00a0$1').split(' ')

/** 레인 도식. '!'로 시작하는 노드는 직접 담당 영역으로 강조 */
export function ArchDiagram({ a, label }: { a: Architecture; label: string }) {
  return (
    <figure className="arch" aria-label={`${label} 시스템 구조`}>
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
              <div className="edge" aria-hidden="true"><span>{edgeWords(a.edges[i]).map((w, k) => <Fragment key={w}>{k > 0 && ' '}<i>{w}</i></Fragment>)}</span></div>
            )}
          </div>
        ))}
      </div>
      <figcaption>
          <span className="legend"><i className="mine-dot" />직접 담당</span> {a.caption}
        </figcaption>
    </figure>
  )
}

export function ThemeToggle() {
  const dark = useTheme() === 'dark'
  return (
    <button type="button" className="bare theme" onClick={() => chooseTheme(dark ? 'light' : 'dark')} aria-pressed={dark} aria-label="다크 테마" title={dark ? '라이트 테마로 전환' : '다크 테마로 전환'}>
      {dark ? <Moon /> : <Sun />}
    </button>
  )
}
