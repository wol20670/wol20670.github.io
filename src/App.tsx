import { useEffect, useRef, useState } from 'react'
import { bySlug } from './data/projects'
import { profile } from './data/profile'
import { Home } from './components/Home'
import { ProjectPage } from './components/ProjectPage'
import { ThemeToggle } from './components/parts'
import { Cat, Out } from './components/icons'
import { readHash } from './hash'
import { blogUrl, isBlog } from './room/links'

// 해시 라우팅(#slug): 아티팩트 뷰어와 GitHub Pages 모두에서 새로고침·직접 접근이 동작한다.
// 프로젝트 slug가 아니면 홈을 그리고 같은 id의 섹션으로 스크롤한다.
const github = profile.links[0].url

/** 해시는 라우팅에 쓰므로 바꾸지 않는다. 바꾸면 상세에서 홈으로 나가 버린다 */
const toMain = (e: React.MouseEvent) => {
  e.preventDefault()
  const main = document.getElementById('main')
  main?.focus()
  main?.scrollIntoView()
}

/** 좁은 화면 메뉴. 바깥을 누르거나 Esc, 항목 선택으로 닫힌다 */
function Menu() {
  const [open, setOpen] = useState(false)
  const box = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (!open) return
    const out = (e: PointerEvent) => { if (!box.current?.contains(e.target as Node)) setOpen(false) }
    const esc = (e: KeyboardEvent) => { if (e.key === 'Escape') { setOpen(false); box.current?.querySelector('button')?.focus() } }
    addEventListener('pointerdown', out)
    addEventListener('keydown', esc)
    return () => { removeEventListener('pointerdown', out); removeEventListener('keydown', esc) }
  }, [open])
  const close = () => setOpen(false)
  return (
    <div className="menu" ref={box}>
      <button type="button" className="bare menu-btn" aria-expanded={open} aria-controls="menu-list" aria-label={open ? '메뉴 닫기' : '메뉴 열기'} onClick={() => setOpen(!open)}>
        <svg viewBox="0 0 22 16" aria-hidden="true"><path d="M1 1.500h20M1 8h20M1 14.500h14" stroke="currentColor" strokeWidth="1.700" strokeLinecap="round" /></svg>
      </button>
      <ul id="menu-list" hidden={!open}>
        <li><a href="#work" onClick={close}>Projects</a></li>
        <li><a href="#skills" onClick={close}>역량과 근거</a></li>
        <li><a href="#about" onClick={close}>소개</a></li>
        <li><a href="#contact" onClick={close}>연락</a></li>
        <li><a href={github} target="_blank" rel="noreferrer" onClick={close}>GitHub <Out /></a></li>
      </ul>
    </div>
  )
}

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
      document.title = `${profile.name} · 백엔드 개발자 포트폴리오`
      if (hash) document.getElementById(hash)?.scrollIntoView()
      else scrollTo(0, 0)
    }
  }, [hash, project])

  return (
    <>
      <a className="skip" href="#main" onClick={toMain}>본문으로 건너뛰기</a>
      <header className={`top${project ? ' top-line' : ''}`}>
        <a className="brand" href="#"><Cat />wol20670</a>
        <nav aria-label="주요 메뉴">
          <a href="#work" className="wide-only">Projects</a>
          <a href={blogUrl}>Blog <Out /></a>
          <a href={github} target="_blank" rel="noreferrer" className="wide-only">GitHub <Out /></a>
          <ThemeToggle />
          <Menu />
        </nav>
      </header>
      <main id="main" tabIndex={-1} key={project?.slug ?? 'home'} className="page">
        {project ? <ProjectPage p={project} /> : <Home />}
      </main>
      <footer className="foot" id="contact">
        <div className="wrap foot-grid">
          <div>
            <h2>연락</h2>
            <p className="muted">백엔드 개발 포지션 제안과 프로젝트 관련 질문은 메일로 받습니다.</p>
          </div>
          <ul className="contact">
            <li><span className="muted">이메일</span><a href={`mailto:${profile.email}`}>{profile.email}</a></li>
            {profile.links.map((l) => (
              <li key={l.url}>
                <span className="muted">{l.label}</span>
                {isBlog(l.url)
                  ? <a href={blogUrl}>{l.url.replace('https://', '')} <Out /></a>
                  : <a href={l.url} target="_blank" rel="noreferrer">{l.url.replace('https://', '')} <Out /></a>}
              </li>
            ))}
          </ul>
        </div>
        <div className="wrap foot-end">
          <p className="fine">모든 수치는 각 프로젝트 페이지의 측정 조건과 출처를 함께 봐 주세요.</p>
          <p className="fine">© 2026 {profile.name}</p>
        </div>
      </footer>
    </>
  )
}
