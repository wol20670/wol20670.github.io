import { projects } from '../data/projects'
import { capabilities, certs, profile, stack, timeline } from '../data/profile'
import { roomSummary } from '../data/room'
import { takeHomeIntro } from '../room/arrival'
import { blogUrl, isBlog } from '../room/links'
import { useTheme } from '../room/theme'
import { Out } from './icons'
import { RoomScene } from './RoomScene'
import { pad } from './parts'

const nameOf = (slug: string) => projects.find((p) => p.slug === slug)?.name ?? slug

function WorkIndex() {
  const mode = useTheme() === 'dark' ? 'night' : 'day'
  return (
    <section className="work" id="work" aria-labelledby="work-h">
      <h2 id="work-h">Projects <sup>{pad(projects.length)}</sup></h2>
      <ol>
        {projects.map((p, i) => (
          <li key={p.slug}>
            <a href={`#${p.slug}`}>
              <span className="work-n">{pad(i + 1)}</span>
              <img className="work-spot" src={`room/spot-${p.slug}-${mode}.webp`} alt="" width="116" height="68" />
              <span className="work-name">{p.name}</span>
              <span className="work-sub">{roomSummary[p.slug]?.subtitle ?? p.nameKo ?? p.tagline}</span>
              <Out />
            </a>
          </li>
        ))}
      </ol>
    </section>
  )
}

export function Home() {
  return (
    <>
      <section className="hero hero-home" aria-labelledby="intro-h">
        <RoomScene scene="a" intro={takeHomeIntro} still="home-still" />
        <div className="hero-text">
          <p className="eyebrow">Backend Developer</p>
          <h1 id="intro-h">Won<br />Byeongchan</h1>
          <p className="hero-sub"><span>{profile.name}</span><span aria-hidden="true">/</span><span>Java · Spring</span></p>
        </div>
      </section>

      <WorkIndex />

      <section className="band" aria-labelledby="lead-h">
        <div className="wrap intro-grid">
          <div>
            <p className="muted">{profile.role}</p>
            <h2 id="lead-h" className="headline">{profile.headline}</h2>
            <p className="lead">{profile.intro[0]}</p>
          </div>
          <dl className="facts-list">
            <div><dt>지원 직무</dt><dd>백엔드 개발</dd></div>
            <div><dt>주력</dt><dd>Java 21 · Spring Boot · JPA · MySQL</dd></div>
            <div><dt>학력</dt><dd>을지대학교 의료IT학과 <span className="muted">2027.02 졸업 예정</span></dd></div>
            <div><dt>교육</dt><dd>을지대 × 원티드 포텐업 <span className="muted">2026.08 ~ 2027.02</span></dd></div>
            <div><dt>연락</dt><dd className="links">
              <a href={`mailto:${profile.email}`}>{profile.email}</a>
              {profile.links.map((l) => isBlog(l.url)
                ? <a key={l.url} href={blogUrl}>{l.label} <Out /></a>
                : <a key={l.url} href={l.url} target="_blank" rel="noreferrer">{l.label} <Out /></a>)}
            </dd></div>
          </dl>
        </div>
      </section>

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
                        <span className="muted">{nameOf(pr.project)}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="band" aria-labelledby="stack-h">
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
                  <span className="when">{t.when}</span>
                  <span><strong>{t.what}</strong><span className="muted">{t.note}</span></span>
                </li>
              ))}
            </ol>
          </div>
          <div>
            <h2>자격증</h2>
            <ol className="timeline">
              {certs.map((c) => (
                <li key={c.what}><span className="when">{c.when}</span><span><strong>{c.what}</strong></span></li>
              ))}
            </ol>
          </div>
        </div>
      </section>
    </>
  )
}
