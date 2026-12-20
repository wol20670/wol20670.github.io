// 프로젝트 데이터 스키마. 새 프로젝트는 projects/ 아래 파일 하나 + index.ts 등록만 하면 된다.

export type Category = 'team' | 'personal' | 'capstone'

export interface Link {
  label: string
  url: string
}

export interface Shot {
  src: string // public/img 기준 상대경로
  alt: string
  caption: string
  /** real: 실제 앱 화면 · masked: 실사용 데이터 화면(개인정보 가림) · demo: 소개 사이트/가이드 데모(mock 데이터) · diagram: 직접 작성한 도식 */
  kind: 'real' | 'masked' | 'demo' | 'diagram'
  /** 종류 라벨 대신 보여 줄 짧은 표시(예: 이전 버전임을 밝힐 때) */
  badge?: string
}

/** 아키텍처 도식: 왼쪽→오른쪽 레인. edges[i]는 lanes[i] → lanes[i+1] 사이 화살표 라벨 */
export interface Architecture {
  lanes: { label: string; nodes: string[] }[]
  edges: string[]
  caption: string
}

export interface CaseStudy {
  id: string
  title: string
  problem: string
  constraints?: string
  /** 당시 실제로 검토한 대안만. 사후 분석은 hindsight에 */
  alternatives?: string
  decision: string
  implementation: string
  verification: string
  result: string
  tradeoffs: string
  hindsight?: string
  evidence: Link[]
}

export type CheckState = 'verified' | 'partial' | 'open'

export interface Check {
  item: string
  state: CheckState
  note: string
}

export interface Project {
  slug: string // URL 해시(#slug)로 사용: 영문 소문자·숫자·하이픈
  name: string
  nameKo?: string
  tagline: string
  category: Category
  period: string
  team: string
  role: string
  status: string
  featured: boolean
  /** 미리보기 배경에 아주 옅게 섞는 프로젝트 고유 색 */
  tint?: string
  order: number
  stack: string[]
  summary: string
  problem: string
  highlights: string[] // 메인 카드에 노출할 핵심 성과(근거 있는 것만)
  /** 노란 강조 칸에 들어갈 단 하나의 수치. 근거·조건을 label에 함께 적는다 */
  keyFigure?: { value: string; label: string }
  shots: Shot[]
  architecture?: Architecture
  contribution: { mine: string[]; shared?: string[]; team?: string[] }
  cases: CaseStudy[]
  checks: Check[]
  limits: string[]
  next: string[]
  links: Link[]
  /** 내부 검증용 출처. 화면에 렌더링하지 않는다 */
  sources?: string[]
}
