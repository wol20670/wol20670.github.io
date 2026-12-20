import { useState } from 'react'
import { projects } from '../data/projects'
import type { Project } from '../data/types'
import { capabilities, certs, profile, stack, timeline } from '../data/profile'
import { ArchDiagram, Frame, categoryLabel, kindLabel, pad } from './parts'

const nameOf = (slug: string) => projects.find((p) => p.slug === slug)?.name ?? slug
const tint = (p: Project) => ({ '--tint': p.tint ?? '#808080' }) as React.CSSProperties

/** 프로젝트 고유 색 패널 + 실제 화면(없으면 코드 기준 구조도) */
function Visual({ p, eager }: { p: Project; eager?: boolean }) {
  return (
    <div className={`panel${p.shots[0] ? '' : ' panel-arch'}`} style={tint(p)}>
      {p.shots[0] ? <Frame shot={p.shots[0]} eager={eager} /> : p.architecture && <ArchDiagram a={p.architecture} label={p.name} mini />}
      {(p.shots[0]?.badge || p.shots[0]?.kind === 'masked') && <span className="panel-tag">{p.shots[0].badge ?? kindLabel.masked}</span>}
    </div>
  )
}

function WorkIndex() {
  const [on, setOn] = useState(0)
  return (
    <section className="band" id="work" aria-labelledby="work-h">
      <div className="wrap">
        <div className="sec-head">
          <h2 id="work-h">프로젝트</h2>
          <p className="mono muted">{pad(1)} — {pad(projects.length)}</p>
        </div>
        <div className="wi">
          <ol className="wi-list">
            {projects.map((p, i) => (
              <li key={p.slug} className={i === on ? 'on' : undefined}>
                <a href={`#${p.slug}`} onMouseEnter={() => setOn(i)} onFocus={() => setOn(i)}>
                  <span className="wi-n mono">{pad(i + 1)}</span>
                  <span className="wi-main">
                    <span className="wi-name">{p.name}</span>
                    <span className="wi-type">{categoryLabel[p.category]} · {p.team.split(' (')[0]}</span>
                    <span className="wi-line">{p.tagline}</span>
                  </span>
                  <span className="wi-go" aria-hidden="true">→</span>
                </a>
                <div className="wi-m" aria-hidden="true">
                  {p.shots[0] && <Visual p={p} />}
                  {p.keyFigure && <p className="kf"><b>{p.keyFigure.value}</b> {p.keyFigure.label}</p>}
                </div>
              </li>
            ))}
          </ol>
          <div className="wi-preview">
            {projects.map((p, i) => (
              <div className={`pv${i === on ? ' on' : ''}`} key={p.slug} inert={i !== on} aria-hidden={i !== on}>
                <a href={`#${p.slug}`} className="pv-visual" tabIndex={-1} aria-hidden="true">
                  <Visual p={p} eager={i === 0} />
                </a>
                <div className="pv-meta">
                  <div>
                    <p className="pv-name">{p.name}{p.nameKo && <span className="muted"> {p.nameKo}</span>}</p>
                    <p className="pv-role"><span className="muted">내 역할</span> {p.role}</p>
                    <p className="pv-stack mono">{p.stack.slice(0, 6).join(' · ')}</p>
                  </div>
                  {p.keyFigure && (
                    <p className="kf kf-big"><b>{p.keyFigure.value}</b><span>{p.keyFigure.label}</span></p>
                  )}
                </div>
                {!p.shots[0] && <p className="fine">화면 캡처 대신 코드를 근거로 그린 구조도입니다.</p>}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export function Home() {
  return (
    <>
      <section className="band intro" aria-labelledby="intro-h">
        <div className="wrap intro-grid">
          <div>
            <p className="who"><b>{profile.name}</b> <span className="muted">{profile.role}</span></p>
            <h1 id="intro-h">{profile.headline}</h1>
            <p className="lead">{profile.intro[0]}</p>
          </div>
          <dl className="intro-facts">
            <div><dt>지원 직무</dt><dd>백엔드 개발</dd></div>
            <div><dt>주력</dt><dd>Java 21 · Spring Boot · JPA · MySQL</dd></div>
            <div><dt>학력</dt><dd>을지대학교 의료IT학과 <span className="muted">2027.02 졸업 예정</span></dd></div>
            <div><dt>교육</dt><dd>을지대 × 원티드 포텐업 <span className="muted">2026.08 ~ 2027.02</span></dd></div>
            <div><dt>연락</dt><dd className="links">
              <a href={`mailto:${profile.email}`}>{profile.email}</a>
              {profile.links.map((l) => <a key={l.url} href={l.url} target="_blank" rel="noreferrer">{l.label} ↗</a>)}
            </dd></div>
          </dl>
        </div>
      </section>

      <WorkIndex />

      <section className="band" id="skills" aria-labelledby="skills-h">
        <div className="wrap">
          <div className="sec-head">
            <h2 id="skills-h">역량과 근거</h2>
            <p className="muted">각 항목은 PR이나 코드로 바로 확인할 수 있습니다.</p>
          </div>
          <p className="lead narrow">{profile.intro[1]}</p>
          <ol className="caps">
            {capabilities.map((c) => (
              <li key={c.title}>
                <h3>{c.title}</h3>
                <div>
                  <p>{c.body}</p>
                  <ul className="proofs">
                    {c.proofs.map((pr) => (
                      <li key={pr.label}>
                        <a href={pr.url} {...(pr.url.startsWith('#') ? {} : { target: '_blank', rel: 'noreferrer' })}>{pr.label}</a>
                        <span className="mono muted">{nameOf(pr.project)}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="band tone" aria-labelledby="stack-h">
        <div className="wrap split">
          <div>
            <h2 id="stack-h">사용해 본 기술</h2>
            <p className="muted">프로젝트 코드로 확인되는 것만 적었습니다.</p>
            <table className="stack-table">
              <tbody>
                {stack.map((s) => (
                  <tr key={s.area}><th scope="row">{s.area}</th><td>{s.items}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="howto">
            <h2>AI 코딩 에이전트와 일하는 방식</h2>
            <p>
              팀 프로젝트 두 개와 개인 프로젝트 두 개는 Claude Code 같은 AI 코딩 에이전트로 구현했습니다. 그래서 무엇을 만들지 정하는 결정 기록,
              서로 어긋나지 않게 하는 계약 문서, 결과를 믿을 수 있게 하는 검증 게이트를 먼저 세웠습니다.
            </p>
            <p>
              PR에는 실제로 돌린 검증과 확인하지 못한 항목을 나눠 적었습니다. 각 프로젝트 페이지에 AI가 작성한 범위를 함께 밝혀 두었습니다.
            </p>
          </div>
        </div>
      </section>

      <section className="band" id="about" aria-labelledby="about-h">
        <div className="wrap split">
          <div>
            <h2 id="about-h">학력과 교육</h2>
            <ol className="timeline">
              {timeline.map((t) => (
                <li key={t.what}>
                  <span className="when mono">{t.when}</span>
                  <span><strong>{t.what}</strong><span className="muted">{t.note}</span></span>
                </li>
              ))}
            </ol>
          </div>
          <div>
            <h2>자격증</h2>
            <ol className="timeline">
              {certs.map((c) => (
                <li key={c.what}><span className="when mono">{c.when}</span><span><strong>{c.what}</strong></span></li>
              ))}
            </ol>
          </div>
        </div>
      </section>
    </>
  )
}
