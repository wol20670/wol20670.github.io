import type { Link } from './types'

// 출처: 본인 이력서(2026.12). 전화번호·주소·생년월일은 싣지 않는다. 이력서 PDF 링크는 공개용 버전이 생기면 links에 추가.
export const profile = {
  name: '원병찬',
  role: '백엔드 개발자 · Java / Spring',
  headline: '동시 요청과 상태 전이에서 데이터가 깨지지 않게 만들고, 개선했다는 사실을 측정으로 확인합니다.',
  intro: [
    '부트캠프 팀 프로젝트 두 개에서 백엔드 도메인과 API 계약, 통합 검증을 맡았습니다. 첫 조회가 동시에 들어오면 503이 나던 문제는 UPSERT와 공유 잠금으로 고쳤습니다. 상태가 한 단계에 갇히던 문제는 생성 열과 UNIQUE·CHECK 제약으로 막았습니다. 결제 수정·취소가 겹치면 변경이 사라지던 문제는 행 잠금으로, 마감 재시도의 이중 결제는 멱등 키로 막았습니다.',
    '느린 API는 감으로 고치지 않습니다. JFR과 EXPLAIN ANALYZE로 원인을 먼저 좁히고 효과를 확인한 변경만 남겼습니다. PR마다 확인하지 못한 항목도 함께 적었습니다.',
  ],
  email: 'wol20670@naver.com',
  links: [
    { label: 'GitHub', url: 'https://github.com/wol20670' },
    { label: '학습 블로그', url: 'https://wol20670.github.io/my-blog/' },
  ] as Link[],
}

export interface Capability {
  title: string
  body: string
  proofs: { label: string; url: string; project: string }[]
}

// 기술 이름 나열 대신 "어떤 문제를 어떤 수단으로 풀었는가"로 묶는다. 근거 링크가 없는 항목은 넣지 않는다.
export const capabilities: Capability[] = [
  {
    title: '트랜잭션과 동시성',
    body: '조회 후 저장하는 경쟁 조건을 DB 수준에서 막았습니다. UPSERT, 공유 잠금(FOR SHARE), 생성 열과 UNIQUE·CHECK 제약을 상황에 맞게 골랐습니다.',
    proofs: [
      { label: '결제 수정·취소 변경 유실 20/20 → 0/20 (결제 행 잠금)', url: 'https://github.com/tuktak-lab/Keepsy/pull/691', project: 'keepsy' },
      { label: '마감 재시도 이중 결제 → Idempotency-Key (결제 행에 키)', url: 'https://github.com/tuktak-lab/Keepsy/pull/692', project: 'keepsy' },
      { label: '동시 첫 조회 503 → UPSERT + FOR SHARE', url: 'https://github.com/SamdoRyu/GRAVIT/pull/310', project: 'gravit' },
      { label: '"거두지 않은 안건 하나"를 생성 열 + UNIQUE로 보장', url: 'https://github.com/SamdoRyu/GRAVIT/pull/320', project: 'gravit' },
      { label: '고객 파기와 예약 생성 경쟁을 FOR SHARE로 정리', url: 'https://github.com/tuktak-lab/Keepsy/pull/293', project: 'keepsy' },
    ],
  },
  {
    title: '측정 기반 성능 개선',
    body: '병목을 먼저 확인하고 고쳤습니다. 프로파일러, 실행 계획, 부하 테스트로 원인을 좁혔고 효과가 확인된 변경만 남겼습니다.',
    proofs: [
      { label: 'JFR: CPU 62%가 auto-flush → 조립 구간만 FlushMode.COMMIT', url: 'https://github.com/SamdoRyu/GRAVIT/pull/310', project: 'gravit' },
      { label: 'EXPLAIN ANALYZE로 인덱스 후보 5개 중 2개만 채택', url: 'https://github.com/tuktak-lab/Keepsy/pull/397', project: 'keepsy' },
    ],
  },
  {
    title: '테스트할 수 있는 도메인 규칙',
    body: '날짜·상태 판정 같은 규칙을 Spring과 DB가 없는 순수 클래스나 단일 함수로 분리했습니다. 경계값은 단위 테스트로 고정했습니다.',
    proofs: [
      { label: '재방문 기간 계산 · 상태 분류 (단위 테스트 25개)', url: 'https://github.com/tuktak-lab/Keepsy/pull/146', project: 'keepsy' },
      { label: '작가 지정 > AI > 휴리스틱 판정을 한 함수로', url: 'https://github.com/wol20670/Novel-Agent/blob/d9eb80151524f754947f5e44864683a9b138f700/src/generators/emotion/resolve.ts#L86-L112', project: 'novel-agent' },
    ],
  },
  {
    title: '계약과 회귀 게이트',
    body: '여러 사람과 여러 AI 세션이 함께 개발해도 결과가 어긋나지 않게 장치를 뒀습니다. 계약 문서 커밋을 고정했고, 예시 JSON 왕복 테스트와 출력 파일 golden 해시를 CI에 연결했습니다.',
    proofs: [
      { label: '사람별 순위 필드를 자동 스캔으로 금지하는 테스트', url: 'https://github.com/SamdoRyu/GRAVIT/pull/79', project: 'gravit' },
      { label: 'Ren\'Py 출력 23구성 SHA-256 golden + ZIP 참조 불변식', url: 'https://github.com/wol20670/Novel-Agent/blob/d9eb80151524f754947f5e44864683a9b138f700/tests/renpy-golden.test.ts#L1-L33', project: 'novel-agent' },
    ],
  },
  {
    title: 'DB가 강제하는 접근 제어',
    body: '서버 없는 구조에서는 Postgres 트리거, RLS, SECURITY DEFINER 함수가 권한 경계 역할을 하도록 설계했습니다.',
    proofs: [
      { label: '운영 중 권한 상승·무단 선생님 가입·제출 위조를 마이그레이션으로 차단', url: '#new-academy', project: 'new-academy' },
      { label: '초대 코드 가입을 트리거 하나로 원자 처리', url: '#new-academy', project: 'new-academy' },
    ],
  },
]

export const stack = [
  { area: '백엔드', items: 'Java 21, Spring Boot (MVC · Data JPA · Security), Flyway, JUnit' },
  { area: '데이터', items: 'MySQL 8.4, PostgreSQL (Supabase), SQLite' },
  { area: '프론트엔드', items: 'TypeScript, React, Vite, Zustand, TanStack Query' },
  { area: 'ML · 서빙', items: 'Python, FastAPI, XGBoost, LightGBM, scikit-learn, SHAP' },
  { area: '도구', items: 'GitHub Actions, Docker Compose, k6, JFR, Claude Code' },
]

export const timeline = [
  {
    when: '2026.08 ~ 2027.02',
    what: '을지대학교 × 원티드 포텐업 서비스 개발 과정 (수료 예정)',
    note: '모듈 2 GRAVIT(4인), 모듈 3 Keepsy(5인)에서 백엔드와 형상관리 담당',
  },
  {
    when: '2025.03 ~ 2027.02',
    what: '을지대학교 의료IT학과 (학사 졸업 예정)',
    note: '편입. 평점 4.05 / 4.5. 2026년 교내 캡스톤 디자인으로 Fintech FDS-Agent 개발',
  },
  {
    when: '2021.03 ~ 2024.12',
    what: '한성대학교 컴퓨터공학부 모바일소프트웨어트랙',
    note: '2학년 2학기 수료 후 편입',
  },
  {
    when: '2026.08 ~',
    what: '학습 블로그 운영',
    note: 'Java, Spring, TypeScript 학습 노트',
  },
]

export const certs = [
  { when: '2026.06', what: '정보처리기사' },
  { when: '2025.11', what: 'ADsP (데이터분석 준전문가)' },
]
