import type { Project } from '../types'

const B = 'https://github.com/wol20670/Novel-Agent/blob/d9eb80151524f754947f5e44864683a9b138f700/'

export const novelAgent: Project = {
  slug: 'novel-agent',
  name: 'Novel-Agent',
  nameKo: 'Ren\'Py 비주얼노벨 제작 보조 웹앱',
  tagline: '대본을 넣으면 장면을 분석하고, 미리보기로 검수한 뒤 실행 가능한 Ren\'Py 프로젝트로 내보내는 비주얼노벨 제작 도구',
  category: 'personal',
  period: '2026.06.09 ~ 10.05 (커밋 기준)',
  team: '개인 (AI 코딩 에이전트 활용)',
  role: '기획, 설계 결정, 승인·리뷰 게이트 운영, 검증',
  status: '개발 종료 (v1 + 안정화 단계 완료)',
  featured: true,
  order: 3,
  tint: '#4f8fb8',
  stack: ['TypeScript', 'React 18', 'Vite', 'Zustand', 'Vitest', 'Playwright', 'JSZip', 'OpenAI API', 'Supabase'],
  summary:
    '텍스트나 엑셀 대본을 규칙 기반 문법으로 해석해 장면, 캐릭터, 표정, 의상 데이터를 만듭니다. 외부 도구로 만든 배경·캐릭터·BGM 파일을 올리고, 인앱 플레이어로 검수한 장면만 Ren\'Py 스크립트와 에셋 ZIP으로 출력합니다. 이미지와 음악은 앱이 생성하지 않습니다.',
  problem:
    '생성된 .rpy 파일은 타입 검사도 Ren\'Py lint도 통과하는데 실행하는 순간 죽을 수 있습니다. 원인은 이스케이프 누락, ZIP에 없는 이미지 참조, 리팩터링 중의 의도치 않은 출력 변화였습니다.',
  highlights: [
    '출력 23구성·256파일의 SHA-256 golden과 ZIP 참조 불변식으로 생성 코드 회귀를 CI에서 차단',
    '작가 지정 > AI > 휴리스틱 > 기본 우선순위를 한 함수에서 판정해 자동화와 수동 제어를 분리',
    '미리보기와 생성기가 같은 스프라이트 선택 함수를 공유해 "미리보기 = 실제 게임" 보장',
  ],
  keyFigure: { value: '256', label: 'golden 해시로 고정한 Ren\'Py 출력 파일 수 (23개 구성)' },
  // 게임 화면 3장: 원본 폴더를 임시 복사해 Ren'Py SDK 8.5.3으로 자동 진행 실행 후 renpy.screenshot (원본 미수정).
  // 앱 화면 3장: 2026-12-14 배포 사이트(로컬 전용 모드, 협업 방 미접속)에서 캡처. 지인이 Novel-Agent로 만든 게임 '카페테리아' 1.0 PC 빌드의
  // 첫 장면 대사 일부와 실제 배경·입화를 넣었다. 에셋은 브라우저 IndexedDB에만 저장(로컬 전용이면 Supabase 업로드 없음, assetsSync.ts).
  shots: [
    { src: 'img/novel-agent-thriller-line.jpg', alt: '스릴러 데모 실행 화면. 비 오는 밤 불 꺼진 사무실에서 보안관제 직원 서윤과 형사 도현이 굳은 얼굴로 마주 서 있고, 대사창에 도현의 대사가 보인다.', caption: '같은 도구, 다른 장르: 직접 쓴 대사 5줄과 GPT로 만든 배경·입화를 넣고 장르 프리셋 "스릴러"로 내보내 Ren\'Py 8.5.3에서 실행한 포트폴리오용 데모 장면입니다. 바로 다음 화면의 「카페테리아」와 같은 생성기가 만든 결과입니다.', kind: 'real', badge: '포트폴리오용 데모 · 실제 실행 화면' },
    { src: 'img/novel-agent-game-scene.jpg', alt: '게임 카페테리아 실행 화면. 카페 배경 왼쪽과 오른쪽에 두 캐릭터가 서 있고, 아래 대사창에 강민주의 대사가 보인다.', caption: '실제 게임 화면: Novel-Agent가 생성한 스크립트로 「카페테리아」 1.0(장면 60개)을 Ren\'Py 8.5.3에서 실행한 첫 장면입니다. 캐릭터가 미리보기와 같은 자리(가로 30%·70%)에 섭니다. 그림은 작가가 GPT 이미지 생성으로 만든 에셋이고, 대사창·메뉴는 장르 프리셋 "로맨스"를 적용한 결과입니다. 에셋과 테마를 바꾸면 같은 대본으로 다른 분위기의 게임을 낼 수 있습니다.', kind: 'real', badge: '실제 게임 실행 화면' },
    { src: 'img/novel-agent-thriller-menu.jpg', alt: '스릴러 데모의 메인 메뉴. 비 오는 밤 한 창문만 불이 켜진 건물 그림 왼쪽에 메뉴가, 오른쪽 아래에 제목 02:14가 있다.', caption: '스릴러 데모의 메인 메뉴: 타이틀 그림(GPT 생성)만 올리면 메뉴 배치·색·글꼴은 장르 프리셋이 정합니다.', kind: 'real', badge: '포트폴리오용 데모 · 실제 실행 화면' },
    { src: 'img/novel-agent-cafe-scenes.jpg', alt: 'Novel-Agent 편집 화면. 가운데 장면 카드에 카페 배경과 화자별 대사가 있고, 오른쪽 미리보기에 카페 배경 위로 두 캐릭터가 서 있다.', caption: '장면 편집: 게임 「카페테리아」 첫 장면의 대사 일부와 실제 배경·입화를 넣은 화면입니다. 대사마다 화자와 표정이 붙고 오른쪽 미리보기에 바로 반영됩니다. 배경·캐릭터 그림은 작가가 GPT 이미지 생성으로 만든 에셋입니다.', kind: 'real' },
    { src: 'img/novel-agent-cafe-assets.jpg', alt: '에셋 탭. 한지수와 강민주 두 캐릭터 카드에 기본·기쁨·슬픔·화남·놀람·수줍음 입화가 하나씩 올라가 있다.', caption: '에셋 설정: 두 캐릭터의 표정별 입화 6종(모두 GPT로 생성한 이미지)을 올린 상태입니다. 미리보기와 Ren\'Py 생성기는 같은 함수로 대사의 표정에 맞는 입화를 고릅니다.', kind: 'real' },
    { src: 'img/novel-agent-cafe-renpy.jpg', alt: 'Ren\'Py 탭. 승인한 장면 1개가 script.rpy로 변환되어 scene, show, 대사 줄이 보인다.', caption: 'Ren\'Py 출력: 승인한 장면만 script.rpy로 바뀌고, 캐릭터 위치와 표정 전환이 코드로 생성됩니다.', kind: 'real' },
  ],
  architecture: {
    lanes: [
      { label: '입력', nodes: ['텍스트 대본', '.xlsx (화자 · 본문 · 번역)', '업로드 에셋 (외부 제작)'] },
      { label: '구조화', nodes: ['규칙 기반 파서 · SceneBuilder', 'Scene[] · Character[] (Zustand)', '재업로드 병합 matchScenes'] },
      { label: '판정 단일 소스', nodes: ['!resolveEmotion (작가 > AI > 휴리스틱)', '!spriteSlots · selectSprite', 'AI 제안 (OpenAI, 선택)'] },
      { label: '출력', nodes: ['인앱 미리보기 ScenePlayer', '!Ren\'Py 생성기 + escape 코어', 'ZIP · 폴더 쓰기'] },
    ],
    edges: ['파싱', '판정', '공유 함수'],
    caption: '파싱, 판정, .rpy 생성, ZIP 작성은 모두 브라우저에서 처리합니다. 서버 쪽은 TTS 프록시용 Vercel Edge 함수 하나와 선택 기능인 Supabase 협업뿐입니다. 노란 칸은 회귀 게이트로 보호하는 지점입니다.',
  },
  contribution: {
    mine: [
      '대본 문법, 데이터 모델, 판정 우선순위 등 설계 결정과 단계별(Phase 1~19, 안정화 R0~R5) 범위 결정',
      '계획 → 외부 모델 리뷰 → 구현 → diff 리뷰 → 커밋 승인으로 이어지는 작업 게이트 운영',
      'golden 회귀·참조 불변식·CI 등 검증 체계 정의와 실제 Ren\'Py SDK 수동 검증',
    ],
    team: ['337커밋 중 299개에 Claude 공동 작성 표기가 있습니다. 구현 코드 대부분은 AI 코딩 에이전트가 작성했습니다.'],
  },
  cases: [
    {
      id: 'regression-gate',
      title: '생성된 Ren\'Py 코드가 실행 중에 죽지 않게 하는 회귀 게이트',
      problem:
        '"할인 20%", "[속보]"처럼 %, [, {가 들어간 대사가 이스케이프되지 않으면 게임 실행 중 크래시가 났습니다. ZIP에 없는 이미지를 참조해도 마찬가지였습니다. 리팩터링 뒤에는 출력이 바뀌었는지 알 방법이 없었습니다.',
      constraints:
        '실제 Ren\'Py SDK lint는 로컬에서만 돌릴 수 있어 CI에 넣을 수 없었습니다. lint도 참조 파일을 스텁으로 채우기 때문에 누락을 잡지 못합니다.',
      alternatives:
        'SDK lint를 게이트에 넣는 방식은 SDK 의존 때문에 제외했습니다. golden 자동 갱신은 "게이트가 스스로를 통과시킨다"는 이유로 금지했습니다(문서 기록).',
      decision:
        '네 가지를 게이트로 세웠습니다. 첫째, 이스케이프 3종을 단일 코어로 통합했습니다. 둘째, "참조 경로 ⊆ ZIP 파일 목록" 불변식 테스트를 만들었습니다. 셋째, 23개 구성 출력의 경로→SHA-256 golden 매니페스트를 두고 수동 명령으로만 갱신하게 했습니다. 넷째, e2e는 매번 임시 폴더에 새로 빌드합니다.',
      implementation:
        'escape.ts가 단일 이스케이프 코어입니다. zip-asset-invariant 테스트와 renpy-golden 테스트가 있고, check.yml이 로컬과 같은 npm run check를 CI에서 실행합니다. BGM을 올리지 않으면 play music 문을 아예 만들지 않습니다.',
      verification:
        '조회한 범위에서 GitHub Actions 26회가 모두 성공했습니다. 각 단계 문서에 "dump:rpy 22~23구성 diff 0"을 기록했습니다. 실제 SDK lint error·warning 0은 로컬 수동 기록입니다.',
      result: '대형 컴포넌트 분리 같은 리팩터링 전후로 생성 출력이 byte 단위로 같은지 자동으로 확인합니다. 크래시 감소율 같은 정량 데이터는 없습니다.',
      tradeoffs: 'golden은 무엇이 바뀌었는지만 알려 주고, 바뀐 결과가 맞는지는 알려 주지 못합니다. 실제 SDK 실행 검증은 여전히 수동입니다.',
      evidence: [
        { label: 'escape.ts', url: B + 'src/renpy/escape.ts#L14-L31' },
        { label: 'zip-asset-invariant.test.ts', url: B + 'tests/zip-asset-invariant.test.ts#L1-L8' },
        { label: 'renpy-golden.test.ts', url: B + 'tests/renpy-golden.test.ts#L1-L33' },
        { label: 'check.yml', url: B + '.github/workflows/check.yml' },
      ],
    },
    {
      id: 'human-over-ai',
      title: 'AI 제안과 작가 지정이 섞여도 되돌릴 수 있게: 판정 단일 소스',
      problem:
        '표정이 6종에서 24종으로 늘면서 키워드 휴리스틱만으로는 한계가 왔습니다. AI 배정을 넣으니 세 가지 문제가 생겼습니다. 작가가 지정한 값과 AI 값을 구분할 수 없었고, 판정이 생성기와 미리보기 여러 곳에 흩어졌고, AI가 실제로 그릴 수 없는 표정을 골랐습니다.',
      constraints: '판정 함수는 React 렌더 중에 불리므로 동기 순수 함수여야 했습니다. 기존에 저장한 프로젝트와도 호환돼야 했습니다.',
      alternatives:
        'AI 값을 emotion 필드에 같이 저장하는 방식은 기각했습니다. 병합 규칙상 작가 지정으로 위장되기 때문입니다. 의상 AI 값을 전용 필드에 저장하는 방식도 오답이 다음 줄로 전파돼 기각하고, 저장하지 않는 제안 + 수락으로 바꿨습니다.',
      decision:
        '작가 > AI > 휴리스틱 > 기본 순서를 resolveEmotionDetailed 하나에서 판정합니다. AI 값은 별도 필드에 둬서 AI 값만 일괄 초기화할 수 있습니다. AI 후보는 그 의상으로 실제 그릴 수 있는 표정으로 제한하고, 후보 밖 응답은 버린 뒤 휴리스틱을 씁니다.',
      implementation:
        'resolve.ts, aiSelect.ts, outfit/apply.ts가 이 판정을 맡습니다. 의상 제안은 revision epoch와 줄 지문으로 수락 시점에 다시 검증합니다.',
      verification: '표정 판정과 AI 선택(53케이스), 의상 AI(72케이스) 테스트가 있습니다. 자체 제작 23케이스에서 의상 AI의 F1은 0.944였습니다. 소규모 자체 데이터라 일반 정확도로 쓰지 않습니다.',
      result: 'AI는 빈칸만 채우고 사람 값을 덮어쓰지 않습니다. 판정 경로가 하나라 생성기와 미리보기가 어긋나지 않습니다.',
      tradeoffs: '시제를 잘못 판단하는 등 알려진 한계가 남아 있습니다. 실제 API 키로 한 표정 AI 품질 검증은 미뤘습니다.',
      evidence: [
        { label: 'resolve.ts', url: B + 'src/generators/emotion/resolve.ts#L86-L112' },
        { label: 'project.ts (emotion / emotionAuto)', url: B + 'src/types/project.ts#L65-L82' },
        { label: 'outfit/apply.ts', url: B + 'src/generators/outfit/apply.ts#L65-L77' },
      ],
    },
    {
      id: 'parity',
      title: '미리보기에서 본 그림이 곧 게임 화면이 되게',
      problem: '같은 대사 줄에서 미리보기는 "의상을 버리고 표정 유지", 생성기는 "의상 유지, 표정 강등"으로 서로 다른 그림을 골랐습니다.',
      constraints: '기존에 생성한 출력이 한 byte도 바뀌면 안 됐습니다. 커스텀 속성 이름은 32비트 해시라 충돌할 수 있었습니다.',
      alternatives: '미리보기 전용 폴백 상태 기계를 따로 두는 방식은 금지했습니다. 표정 이름 기준 비교는 기존 출력을 바꿔서 기각했습니다.',
      decision: '생성기의 spriteSlots·selectSprite를 export하고, 미리보기가 같은 함수를 import해 쓰게 했습니다.',
      implementation: 'generate.ts에서 export하고 ScenePlayer.tsx에서 사용합니다. 폴백 순서는 요청 의상 → 기본 의상 → 전체입니다.',
      verification: 'Phase 9 기록: vitest 729개 통과, .rpy 22구성 245파일 회귀 0, 브라우저 e2e와 콘솔 에러 0 확인.',
      result: '미리보기 검수가 실제 게임 출력 검수와 같아졌습니다.',
      tradeoffs: '해시 충돌 자체는 해결하지 않았습니다.',
      evidence: [
        { label: 'generate.ts', url: B + 'src/renpy/generate.ts#L284-L297' },
        { label: 'ScenePlayer.tsx', url: B + 'src/components/ScenePlayer.tsx#L128-L208' },
      ],
    },
  ],
  checks: [
    { item: 'CI (GitHub Actions)', state: 'verified', note: '조회 범위 26회 모두 성공' },
    { item: '테스트 규모', state: 'verified', note: 'main d9eb801 GitHub Actions: 테스트 파일 70개, 1,181개 통과' },
    { item: '협업 서버 접근 제어', state: 'verified', note: '초대 계정 전용 정책 · 버킷 비공개 hosted 적용, 비로그인 접근 거부 확인 (PHASES.md S1-D1, 2026-12-20)' },
    { item: 'Ren\'Py SDK lint 0', state: 'partial', note: '로컬 수동 실행 기록' },
    { item: '실사용 · 게임 제작', state: 'partial', note: '지인이 이 도구로 만든 Ren\'Py 게임 「카페테리아」 1.0 PC 빌드 확인 (README에 "Novel-Agent 자동 생성", 장면 60개). 외부 출시 여부는 미확인' },
  ],
  limits: [
    '구현 코드 대부분을 AI 코딩 에이전트가 작성했습니다. 내 역할은 결정, 게이트, 검증입니다.',
    '협업 데이터는 초대 계정끼리 방 구분 없이 접근합니다. 방 단위 권한과 접속자 표시 보호는 다음 단계로 남겨 두었습니다. 배포본은 지인 작업용이라 URL은 싣지 않습니다.',
    '초기에 있던 이미지·음악 생성 연동은 2026-07-06에 제거했습니다.',
  ],
  next: ['협업의 방 단위 권한과 접속자 표시 보호(S1-D2)', '계정 비밀번호 재설정 화면', '실제 Ren\'Py 실행 스모크를 자동화'],
  links: [{ label: '저장소', url: 'https://github.com/wol20670/Novel-Agent' }],
  sources: ['scratchpad/analysis/novel-agent.md', 'Novel-Agent@d9eb801', 'Novel-Agent@3ebc4ae'],
}
