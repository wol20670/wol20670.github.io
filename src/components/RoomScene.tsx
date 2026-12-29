import { useEffect, useRef, useState } from 'react'
import { RoomScene as Player, type SceneName, type SceneState } from '../room/scene'
import { useTheme } from '../room/theme'

/** 방 장면과 재생 버튼. still 은 모바일에서 영상 전·모션 줄이기 때 보여 줄 그림 이름 */
export function RoomScene({ scene, intro, still }: { scene: SceneName; intro: () => boolean; still: string }) {
  const box = useRef<HTMLDivElement>(null)
  const player = useRef<Player | null>(null)
  const theme = useTheme() === 'dark' ? 'night' : 'day'
  const [s, setS] = useState<{ state: SceneState; paused: boolean }>({ state: 'rest', paused: false })

  useEffect(() => {
    const p = new Player(box.current!, { scene, theme, base: 'room/', intro: intro(), onChange: setS })
    player.current = p
    return () => { p.destroy(); player.current = null }
  }, [scene]) // 테마 변경은 아래에서 이어받는다

  useEffect(() => { player.current?.setTheme(theme) }, [theme])

  const stopped = s.paused || s.state === 'still'
  return (
    <>
      <picture className="scene-still" aria-hidden="true">
        <source media="(min-width: 768px)" srcSet="data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==" />
        <img src={`room/${still}-${theme}.webp`} alt="" />
      </picture>
      <div className="scene" ref={box} aria-hidden="true" />
      <div className="scene-ctl">
        {s.state === 'intro' && !s.paused && <button type="button" className="scene-skip" onClick={() => player.current?.skip()}>건너뛰기</button>}
        <button type="button" className="scene-btn" onClick={() => player.current?.toggle()} aria-label={stopped ? '애니메이션 재생' : '애니메이션 일시 정지'}>
          <svg viewBox="0 0 24 24" aria-hidden="true">{stopped ? <path d="M9 6.8v10.4L17.2 12Z" fill="currentColor" /> : <path d="M9.4 7.5v9M14.6 7.5v9" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />}</svg>
        </button>
      </div>
    </>
  )
}
