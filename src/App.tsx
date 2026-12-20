import { useEffect, useState } from 'react'
import { bySlug } from './data/projects'
import { profile } from './data/profile'
import { Home } from './components/Home'
import { ProjectPage } from './components/ProjectPage'
import { ThemeToggle } from './components/parts'

// 해시 라우팅(#slug): 아티팩트 뷰어와 GitHub Pages 모두에서 새로고침·직접 접근이 동작한다.
// 프로젝트 slug가 아니면 홈을 그리고 같은 id의 섹션으로 스크롤한다.
const readHash = () => decodeURIComponent(location.hash.slice(1))

export function App() {
  const [hash, setHash] = useState(readHash)

  useEffect(() => {
    const on = () => setHash(readHash())
    addEventListener('hashchange', on)
    return () => removeEventListener('hashchange', on)
  }, [])

  const project = bySlug(hash)

  useEffect(() => {
    if (project) {
      scrollTo(0, 0)
      document.title = `${project.name} · ${profile.name}`
    } else {
      document.title = `${profile.name} · 포트폴리오`
      if (hash) document.getElementById(hash)?.scrollIntoView()
      else scrollTo(0, 0)
    }
  }, [hash, project])

  return (
    <>
      <a className="skip" href="#main">본문으로 건너뛰기</a>
      <header className="top">
        <div className="wrap top-in">
          <a className="brand" href="#">{profile.name}<span>.</span></a>
          <nav aria-label="주요 섹션">
            <a href="#work">프로젝트</a>
            <a href="#about">소개</a>
            <a href="#contact">연락</a>
            <a href={profile.links[0].url} target="_blank" rel="noreferrer" className="ext">GitHub ↗</a>
            <ThemeToggle />
          </nav>
        </div>
      </header>
      <main id="main" tabIndex={-1} key={project?.slug ?? 'home'} className="page">
        {project ? <ProjectPage p={project} /> : <Home />}
      </main>
      <footer className="band foot" id="contact">
        <div className="wrap foot-grid">
          <div>
            <h2>연락</h2>
            <p className="muted">백엔드 개발 포지션 제안과 프로젝트 관련 질문은 메일로 받습니다.</p>
          </div>
          <ul className="contact">
            <li><span className="muted">이메일</span><a href={`mailto:${profile.email}`}>{profile.email}</a></li>
            {profile.links.map((l) => (
              <li key={l.url}><span className="muted">{l.label}</span><a href={l.url} target="_blank" rel="noreferrer">{l.url.replace('https://', '')} ↗</a></li>
            ))}
          </ul>
        </div>
        <div className="wrap foot-end">
          <p className="fine">모든 수치는 각 프로젝트 페이지의 측정 조건과 출처를 함께 봐 주세요.</p>
          <p className="fine mono">© 2026 {profile.name}</p>
        </div>
      </footer>
    </>
  )
}
