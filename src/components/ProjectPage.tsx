import { useEffect, useState } from 'react'
import type { CaseStudy, Project } from '../data/types'
import { projects } from '../data/projects'
import { ArchDiagram, Gallery, categoryLabel, pad, stateLabel } from './parts'

const steps: [keyof CaseStudy, string][] = [
  ['problem', '문제'],
  ['constraints', '제약'],
  ['alternatives', '검토한 대안'],
  ['decision', '결정'],
  ['implementation', '구현'],
  ['verification', '검증'],
  ['result', '결과'],
  ['tradeoffs', '남은 비용'],
  ['hindsight', '지금 관점'],
]

const Ext = ({ url, children }: { url: string; children: React.ReactNode }) => (
  <a href={url} target="_blank" rel="noreferrer">{children}</a>
)

/** 스크롤 위치에 맞춰 목차의 현재 섹션을 고른다 */
function useSpy(ids: string[]) {
  const [cur, setCur] = useState(ids[0])
  useEffect(() => {
    const spy = new IntersectionObserver(
      (es) => { for (const e of es) if (e.isIntersecting) setCur(e.target.id) },
      { rootMargin: '-20% 0px -70% 0px' },
    )
    for (const id of ids) { const el = document.getElementById(id); if (el) spy.observe(el) }
    return () => spy.disconnect()
  }, [ids.join()])
  return cur
}

export function ProjectPage({ p }: { p: Project }) {
  const i = projects.indexOf(p)
  const prev = projects[i - 1]
  const next = projects[i + 1]
  const toc = [
    ['overview', '개요'],
    p.architecture && ['arch', '시스템 구조'],
    ['contrib', '내 기여와 팀 성과'],
    ...p.cases.map((c, n) => [`case-${c.id}`, `사례 ${n + 1}. ${c.title}`, 'sub']),
    ['checks', '검증 상태'],
    ['limits', '한계와 다음 단계'],
  ].filter(Boolean) as string[][]
  const cur = useSpy(toc.map((t) => t[0]))
  const jump = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault() // 해시는 프로젝트 라우팅에 쓰므로 그대로 둔다
    document.getElementById(id)?.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
  }
  const style = { '--tint': p.tint ?? '#808080' } as React.CSSProperties

  return (
    <article className="pp" style={style}>
      <header className="band pp-head">
        <div className="wrap">
          <a className="back" href="#work">← 모든 프로젝트</a>
          <p className="muted">{categoryLabel[p.category]} · {pad(i + 1)} / {pad(projects.length)}</p>
          <h1>{p.name}{p.nameKo && <span className="muted"> {p.nameKo}</span>}</h1>
          <p className="lead">{p.tagline}</p>
          <dl className="facts">
            <div><dt>기간</dt><dd>{p.period}</dd></div>
            <div><dt>형태 · 인원</dt><dd>{categoryLabel[p.category]} · {p.team}</dd></div>
            <div><dt>내 역할</dt><dd>{p.role}</dd></div>
            <div><dt>상태</dt><dd>{p.status}</dd></div>
            <div className="wide"><dt>기술</dt><dd className="mono">{p.stack.join(' · ')}</dd></div>
          </dl>
          {p.links.length > 0 && (
            <p className="link-row">{p.links.map((l) => <Ext key={l.url} url={l.url}>{l.label} ↗</Ext>)}</p>
          )}
        </div>
      </header>

      {p.shots.length > 0 && (
        <section className="band showcase" aria-label="실제 화면">
          <div className="wrap"><Gallery shots={p.shots} /></div>
        </section>
      )}

      <div className="wrap pp-body">
        <nav className="toc" aria-label="이 페이지 목차">
          <p className="toc-h">이 페이지</p>
          <ol>
            {toc.map(([id, label, sub]) => (
              <li key={id} className={sub ? 'sub' : undefined}>
                <a href={`#${p.slug}`} onClick={jump(id)} aria-current={cur === id ? 'location' : undefined}>{label}</a>
              </li>
            ))}
          </ol>
        </nav>

        <div className="pp-main">
          <section id="overview" aria-labelledby="ov-h">
            <h2 id="ov-h">개요</h2>
            <p>{p.summary}</p>
            <h3>해결하려던 문제</h3>
            <p>{p.problem}</p>
            {p.keyFigure && (
              <p className="kf kf-big"><b>{p.keyFigure.value}</b><span>{p.keyFigure.label}</span></p>
            )}
            <h3>핵심 결과</h3>
            <ul className="ticks">{p.highlights.map((h) => <li key={h}>{h}</li>)}</ul>
            {p.shots.length === 0 && (
              <p className="fine">이 프로젝트의 실제 화면 캡처는 아직 준비하지 않았습니다. 아래 구조도는 코드를 근거로 직접 그린 것입니다.</p>
            )}
          </section>

          {p.architecture && (
            <section id="arch" aria-labelledby="arch-h">
              <h2 id="arch-h">시스템 구조</h2>
              <div className="scroll-x"><ArchDiagram a={p.architecture} label={p.name} /></div>
            </section>
          )}

          <section id="contrib" aria-labelledby="ct-h">
            <h2 id="ct-h">내 기여와 팀 성과</h2>
            <div className="contrib">
              <div className="mine"><h3>직접 담당</h3><ul className="ticks">{p.contribution.mine.map((x) => <li key={x}>{x}</li>)}</ul></div>
              {p.contribution.shared && <div><h3>함께 한 일</h3><ul>{p.contribution.shared.map((x) => <li key={x}>{x}</li>)}</ul></div>}
              {p.contribution.team && <div><h3>{p.category === 'team' ? '팀 성과 (내 단독 성과 아님)' : '참고'}</h3><ul>{p.contribution.team.map((x) => <li key={x}>{x}</li>)}</ul></div>}
            </div>
          </section>

          {p.cases.map((c, n) => (
            <section className="case" key={c.id} id={`case-${c.id}`} aria-labelledby={`h-${c.id}`}>
              <p className="case-n">사례 {pad(n + 1)}</p>
              <h2 id={`h-${c.id}`}>{c.title}</h2>
              <dl className="steps">
                {steps.map(([k, label]) =>
                  c[k] ? (
                    <div key={k} className={k === 'result' ? 'res' : undefined}>
                      <dt>{label}</dt>
                      <dd>{c[k] as string}</dd>
                    </div>
                  ) : null,
                )}
              </dl>
              {c.evidence.length > 0 && (
                <p className="evidence"><span className="muted">근거</span>{c.evidence.map((e) => <Ext key={e.url} url={e.url}>{e.label} ↗</Ext>)}</p>
              )}
            </section>
          ))}

          <section id="checks" aria-labelledby="ck-h">
            <h2 id="ck-h">검증 상태</h2>
            <p className="fine">확인됨: 저장소·CI 기록으로 확인. 조건부: 자기 보고나 측정 조건이 붙음. 미확인 · 없음: 근거가 없거나 하지 않음.</p>
            <div className="scroll-x">
              <table className="checks stack">
                <thead><tr><th>항목</th><th>상태</th><th>근거와 조건</th></tr></thead>
                <tbody>
                  {p.checks.map((c) => (
                    <tr key={c.item}>
                      <td data-l="항목">{c.item}</td>
                      <td data-l="상태"><span className={`state st-${c.state}`}>{stateLabel[c.state]}</span></td>
                      <td data-l="근거와 조건">{c.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section id="limits" aria-labelledby="lm-h">
            <h2 id="lm-h">한계와 다음 단계</h2>
            <div className="contrib">
              <div><h3>한계</h3><ul>{p.limits.map((x) => <li key={x}>{x}</li>)}</ul></div>
              <div><h3>다음에 할 일</h3><ul>{p.next.map((x) => <li key={x}>{x}</li>)}</ul></div>
            </div>
            {p.links.length > 0 && (
              <p className="link-row">{p.links.map((l) => <Ext key={l.url} url={l.url}>{l.label} ↗</Ext>)}</p>
            )}
          </section>
        </div>
      </div>

      <nav className="band pager" aria-label="다른 프로젝트">
        <div className="wrap">
          {prev ? <a href={`#${prev.slug}`}><span className="muted">이전</span>{prev.name}</a> : <span />}
          {next ? <a href={`#${next.slug}`} className="nx"><span className="muted">다음</span>{next.name}</a> : <span />}
        </div>
      </nav>
    </article>
  )
}
