// 상세 첫 화면에 보여 주는 요약. 디자인 시안의 짧은 문구이며, 모든 값은 projects/*.ts 의 내용과 같아야 한다.
// 측정 조건, 기간 단서, 전체 스택은 같은 페이지 아래쪽 본문에 그대로 나온다.

export interface RoomSummary {
  subtitle: string
  blurb: [string, string]
  period: string
  role: string
  stack: string[]
  /** 구조 요약: 세 칸과 그 사이 두 연결 */
  flow: { nodes: [string, string, string]; edges: [string, string] }
  study: { title: string; condition: string; figures: [Figure, Figure] }
}
interface Figure { value: string; label: string }

export const roomSummary: Record<string, RoomSummary> = {
  gravit: {
    subtitle: '3D 팀 프로젝트 학습 서비스',
    blurb: ['GitHub 이슈와 PR을 3D 공간에서 확인하고', '팀의 회의와 회고를 기록합니다.'],
    period: '2026.10.27 – 11.12',
    role: '기획 · 백엔드 · 통합 검증',
    stack: ['Java 21', 'Spring Boot', 'MySQL', 'React', 'Three.js'],
    flow: { nodes: ['React', 'Spring Boot', 'MySQL'], edges: ['REST / SSE', 'JPA'] },
    study: {
      title: 'Snapshot API 성능 개선',
      condition: '로컬 측정 · large · VU 10',
      figures: [{ value: '−30.6%', label: 'p95 응답 시간' }, { value: '+45.1%', label: '처리량' }],
    },
  },
  keepsy: {
    subtitle: '뷰티샵 고객 관리 CRM',
    blurb: ['고객별 시술 기록과 사진을 관리하고', '다음 방문 시기를 예측합니다.'],
    period: '2026.11.19 – 12.03',
    role: '백엔드 · 재방문 예측 · 결제',
    stack: ['Java 21', 'Spring Boot', 'MySQL', 'Next.js', 'TypeScript'],
    flow: { nodes: ['Next.js', 'Spring Boot', 'MySQL'], edges: ['REST', 'JPA'] },
    study: {
      title: '결제 변경 유실 방지',
      condition: '수정·취소 동시 요청 20회',
      figures: [{ value: '20 / 20', label: '행 잠금 적용 전' }, { value: '0 / 20', label: '행 잠금 적용 후' }],
    },
  },
  'novel-agent': {
    subtitle: '비주얼노벨 제작 도구',
    blurb: ['대본을 장면별로 나눠 미리 보고', 'Ren’Py 프로젝트로 내보냅니다.'],
    period: '2026.06.09 – 10.05',
    role: '기획 · 설계 · 검증',
    stack: ['TypeScript', 'React', 'Vite', 'Zustand', 'Playwright'],
    flow: { nodes: ['Script', 'SceneBuilder', 'Ren’Py ZIP'], edges: ['Parse', 'Export'] },
    study: {
      title: '출력 파일 회귀 테스트',
      condition: 'SHA-256 해시 비교',
      figures: [{ value: '23', label: '테스트 구성' }, { value: '256', label: '검증 파일 수' }],
    },
  },
  'new-academy': {
    subtitle: '학생 성적 관리 플랫폼',
    blurb: ['성적과 과제를 학생별로 관리하고', '역할에 따라 접근 권한을 나눕니다.'],
    period: '2026.07.15 – 07.28',
    role: '개인 개발 · 배포 · 운영',
    stack: ['React', 'TypeScript', 'TanStack Query', 'Supabase'],
    flow: { nodes: ['React', 'Supabase', 'PostgreSQL'], edges: ['API', 'RLS'] },
    study: {
      title: '권한과 운영 안정성 검증',
      condition: '운영 DB 및 워크플로 점검',
      figures: [{ value: '6 / 6', label: '권한 테스트 통과' }, { value: '40 / 40', label: 'Keepalive 성공' }],
    },
  },
  'fds-agent': {
    subtitle: '이상 거래 탐지 시스템',
    blurb: ['거래 위험도를 평가하고 판단 근거와', '권고 조치를 함께 제공합니다.'],
    period: '2026.04 – 06',
    role: '모델 학습 · API · 검증',
    stack: ['Python', 'XGBoost', 'LightGBM', 'FastAPI', 'SHAP'],
    flow: { nodes: ['PaySim', 'Stacking', 'FastAPI'], edges: ['학습', '서빙'] },
    study: {
      title: '시간 분할 테스트',
      condition: 'PaySim 합성 데이터 · 시드 3개 평균',
      figures: [{ value: '99.53%', label: 'Recall' }, { value: '100%', label: 'Precision' }],
    },
  },
}

/** 기술 로고. 출처: Devicon(MIT), Simple Icons(CC0), XGBoost·LightGBM·SHAP 공식 저장소. 상표권은 각 소유자에게 있다 */
const logos: Record<string, string> = {
  'Java 21': 'java.svg', 'Spring Boot': 'spring-boot.svg', MySQL: 'mysql.svg', React: 'react.svg', 'Three.js': 'three.svg',
  'Next.js': 'next.svg', TypeScript: 'typescript.svg', Vite: 'vite.svg', Zustand: 'zustand.webp', Playwright: 'playwright.svg',
  'TanStack Query': 'tanstack.svg', Supabase: 'supabase.svg',
  Python: 'python.svg', XGBoost: 'xgboost.svg', LightGBM: 'lightgbm.svg', FastAPI: 'fastapi.svg', SHAP: 'shap.svg',
}
export const logoOf = (name: string) => logos[name] && `room/logo-${logos[name]}`

export const artOf = (slug: string) => `room/art-${slug}.${slug === 'new-academy' ? 'svg' : 'webp'}`
