import type { Project } from '../types'

const PR = (n: number) => `https://github.com/SamdoRyu/GRAVIT/pull/${n}`

export const gravit: Project = {
  slug: 'gravit',
  name: 'GRAVIT',
  nameKo: '3D 팀 프로젝트 학습 서비스',
  tagline: '팀의 GitHub 이슈·PR과 회의·도움 요청을 3D 우주정거장 사무실로 보여 주는 팀 프로젝트 학습 서비스',
  category: 'team',
  period: '2026.10.27 ~ 11.12 (기획 포함, 구현 약 10일)',
  team: '4인 (백엔드 2 · 프론트엔드 2)',
  role: '총괄·기획, API 계약 문서 담당, 백엔드 일부(도움 요청·회의·회고·Snapshot), 통합 검증',
  status: '개발 종료 · 배포하지 않음(팀 결정) · 로컬 실행',
  featured: true,
  order: 1,
  tint: '#5866d6',
  stack: ['Java 21', 'Spring Boot 4.1', 'Spring Data JPA', 'Spring Security', 'MySQL 8.4', 'Flyway', 'React 19', 'Three.js / R3F', 'Zustand', 'GitHub App'],
  summary:
    '팀 GitHub 레포를 읽기 전용으로 동기화해 이슈·PR·팀원을 3D 공간에 배치합니다. 회의 안건, 도움 요청, 강사 답변, 회고처럼 GitHub에 없는 기록만 앱에 저장합니다.',
  problem:
    '2주짜리 부트캠프 팀 프로젝트에서는 막힘이 하루만 방치돼도 일정이 무너집니다. PR과 이슈에 대한 의견은 코멘트에 묻히고, 프로젝트가 끝나면 기술 결정이 정리되지 않은 채 남습니다.',
  highlights: [
    'Snapshot API 병목을 JFR로 진단해 large 데이터 p95 −30.6%, 처리량 +45.1% (로컬 측정)',
    '동시 첫 조회에서 나던 503을 UPSERT + FOR SHARE로 제거 (재현 5/5 → 0)',
    '계약 문서 커밋 고정과 예시 JSON 왕복 테스트로 4인과 여러 AI 세션의 병렬 개발 정합성 유지',
  ],
  keyFigure: { value: '−30.6%', label: 'Snapshot API p95 (large · VU10, 로컬 1대)' },
  shots: [
    { src: 'img/gravit-mock-04-main-station-full.jpg', alt: '3D 우주정거장 사무실 전체 화면. 상단에 종료까지 D-11, 열린 PR 2, 평균 리뷰 대기 시간이 보인다.', caption: '사무실 전체 화면: 팀원 책상, 이슈·PR 도형, 도움 요청 배지 (3D 장면은 팀원 FG-Kaki 구현)', kind: 'demo' },
    { src: 'img/gravit-server-22-instructor-help.jpg', alt: '오른쪽 패널에 도움 요청과 강사 답변이 열린 화면', caption: '도움 요청과 강사 답변 (Spring 서버 + 시연용 seed 데이터)', kind: 'real' },
    { src: 'img/gravit-mock-06-pr-detail.jpg', alt: 'PR 상세 패널과 추천·비추천 익명 평가', caption: 'PR 상세와 익명 추천·비추천 평가', kind: 'demo' },
    { src: 'img/gravit-server-20-instructor-main.jpg', alt: '강사 계정으로 연 시연 사무실과 칸반 패널', caption: '강사 계정으로 연 시연 사무실 (서버 연결, seed 데이터)', kind: 'real' },
  ],
  architecture: {
    lanes: [
      { label: '브라우저', nodes: ['React SPA', 'DataSource (api | mock)', 'Zustand → buildSceneModel', 'R3F 3D 장면'] },
      { label: 'Spring Boot (모듈형 모놀리스)', nodes: ['Security · 세션 · CSRF', 'GitHub App 리더 · 5분 폴링', '!Snapshot 조립', '!도움 요청 · 회의 · 회고', 'SSE 이벤트 허브'] },
      { label: '저장소 · 외부', nodes: ['MySQL 8.4 · Flyway V1~V8', 'GitHub API (읽기 전용)'] },
    ],
    edges: ['REST + SSE', 'JPA · RestClient'],
    caption: '노란 칸이 직접 구현한 서버 영역입니다. 3D 장면은 FG-Kaki, GitHub App 연동·인증은 yang7493이 구현했습니다. GitHub은 설치 토큰으로 GET만 호출합니다.',
  },
  contribution: {
    mine: [
      '기획 저장소 60커밋 중 56커밋 작성: 문제 정의, 아키텍처, 결정 회의록, 정합성 감사',
      '계약 문서(CONTRACTS) 담당: 기준 계약 커밋 SHA 갱신 PR 9회, 변경 이력 표 유지',
      '백엔드 도움 요청·회의·스탠드업·회고 리포트·Snapshot API 구현 (#78~#174, #310, #320)',
      'NoRankingFieldsTest: 사람별 합계·순위 필드를 클래스패스와 예시 JSON에서 자동 스캔해 금지 (#79)',
      '리허설 레포로 실제 GitHub 동기화 결과를 원본과 대조하는 통합 검증',
      '모노레포 초기 구성, PR·이슈 템플릿, CI, CODEOWNERS; 이슈 144개 중 110개 작성',
    ],
    shared: [
      'workspace·sync 패키지: yang7493이 만든 엔티티·서비스에 메서드와 서비스를 추가',
      '도움 요청·스탠드업의 프론트 데이터 계층: 프론트 담당 동의 아래 작업 (#186, #188)',
    ],
    team: [
      '3D 장면·좌표·드래그 상호작용과 첫 로드 TBT 개선 (FG-Kaki)',
      'GitHub App 연동, 인증·인가, 동기화 대부분 (yang7493)',
      'HUD·DataSource 다수와 E2E spec 대부분 (JHee0209)',
    ],
  },
  cases: [
    {
      id: 'snapshot',
      title: 'Snapshot API: 느려지는 원인과 동시 첫 조회 503을 함께 해결',
      problem:
        '3D 화면 전체를 한 번에 주는 GET /workspaces/{id}/snapshot이 데이터가 커질수록 느려졌습니다. 동기화 상태 행이 아직 없는 사무실에 첫 요청 두 개가 동시에 오면 한쪽이 503을 받았습니다.',
      constraints:
        'Snapshot 트랜잭션은 동기화 상태 행을 처음 만들 수 있어야 해서 readOnly로 둘 수 없습니다. API·DTO·스키마·권한은 바꾸지 않아야 했습니다. 환경은 MySQL 8.4 REPEATABLE READ, 커넥션 풀 10개입니다.',
      alternatives:
        '당시 PR에 적은 대안: readOnly=true는 최초 생성이 깨지고, 예외 후 재조회는 실패한 트랜잭션을 다시 쓸 수 없습니다. REQUIRES_NEW는 요청당 커넥션 2개로 풀 포화 위험이 있고, synchronized는 다중 인스턴스에서 보장되지 않습니다. OSIV 끄기는 실험했지만 처리량 변화가 없어 기각했습니다.',
      decision:
        '요청당 SQL이 32문장으로 일정해 N+1은 원인에서 뺐습니다. JFR에서 CPU 샘플의 62.2%가 쿼리 직전 auto-flush의 dirty checking이었습니다. 그래서 조립 구간만 FlushMode.COMMIT으로 바꿨습니다. 최초 생성 경쟁은 INSERT … ON DUPLICATE KEY UPDATE와 공유 잠금 읽기로 처리했습니다.',
      implementation:
        '진입 시 flush 후 조립 구간만 COMMIT 모드로 두고, finally에서 원래 모드를 복원합니다. SyncStateRepository.insertIfAbsent는 UPSERT로 행을 보장하고 PESSIMISTIC_READ(FOR SHARE)로 읽습니다. 행이 이미 있는 평소 경로는 잠금 없이 지나갑니다.',
      verification:
        'SnapshotFlushIntegrationTest에서 dirty check 0회와 동시 첫 조회 2×5·4×5 라운드 전부 200·행 1개를 확인했습니다. 예외 시 모드 복원 테스트도 있습니다. 변경 전후 응답과 SQL 수가 같은지 비교했고, k6로 3회 측정한 중앙값을 기록했습니다.',
      result:
        'large VU10: p95 236.8 → 164.3ms(−30.6%), RPS 48.1 → 69.8(+45.1%). dirty check 19 → 0회, flush 비중 62.2% → 13.4%. 동시 첫 조회 503은 매 라운드 재현되던 것이 0이 됐습니다.',
      tradeoffs:
        'medium VU20의 p99는 142.0 → 161.5ms로 오히려 나빠졌고 원인은 아직 모릅니다. 로컬 PC 1대·합성 데이터 측정이고, 병합된 main에서 다시 재지 않았습니다. k6 원본 로그는 레포에 없습니다. 네이티브 UPSERT라 MySQL에 묶입니다.',
      evidence: [
        { label: 'PR #310', url: PR(310) },
        { label: 'Issue #309', url: 'https://github.com/SamdoRyu/GRAVIT/issues/309' },
        { label: '성능 요약 문서', url: 'https://github.com/SamdoRyu/gravit-showcase/blob/main/public/downloads/gravit-performance-summary.md' },
      ],
    },
    {
      id: 'help-agenda',
      title: '도움 요청 ↔ 회의 안건 상태 전이를 DB 제약으로 보장',
      problem:
        '도움 요청을 회의 안건으로 올렸다가 거두면 상태가 on_agenda에 갇혔습니다. 그 뒤로는 다시 올리기와 닫기가 모두 409였습니다. "도움 요청당 안건 하나" UNIQUE 제약도 재전환을 막았습니다.',
      constraints:
        '거둔 안건 기록은 남겨야 했습니다. API·DTO·에러 코드는 그대로 두고, 이미 쌓인 데이터를 보정해야 했습니다. help와 meeting 패키지 경계도 유지해야 했습니다.',
      alternatives:
        '직전 상태를 안건 행에 저장하는 방식, 코멘트 이력으로 재계산하는 방식(처음 구현했지만 반복 전환 시 판단할 수 없어 폐기), 거둔 행을 재사용하는 방식(철회 기록이 사라짐)을 검토했습니다.',
      decision:
        'help_request에 status_before_agenda를 두고, ON_AGENDA일 때만 값이 있도록 CHECK를 걸었습니다. WITHDRAWN이 아닐 때만 값을 갖는 생성 열 active_help_request_id에 UNIQUE를 걸어 "거두지 않은 안건 하나"를 DB가 보장하게 했습니다.',
      implementation:
        'V6 마이그레이션에서 기존 데이터를 한 번 채웠습니다. 외래키가 쓰던 인덱스를 고려해 일반 인덱스를 먼저 만든 뒤 교체했습니다. 철회와 상태 복구는 같은 트랜잭션에서 하고, 알림은 커밋 뒤에 보냅니다. 계약 문서 PR(#319)을 먼저 병합하고 코드 PR(#320)을 올렸습니다.',
      verification:
        '커밋까지 가는 통합 테스트로 복구 실패 시 롤백을 확인했습니다. 동시 재전환 3회에서 매번 201 하나와 409 하나가 나왔습니다. V1~V5 DB에 V6를 적용해 백필, CHECK(3819), UNIQUE(1062) 위반이 의도대로 나는지 확인했습니다.',
      result: '거둔 안건을 다시 올릴 수 있게 됐고, 철회 기록도 남습니다.',
      tradeoffs: '생성 열과 CHECK는 MySQL 8 문법에 의존합니다. 상태 규칙 일부가 애플리케이션과 DB에 나뉘어 있습니다.',
      evidence: [
        { label: 'PR #320', url: PR(320) },
        { label: 'Issue #313', url: 'https://github.com/SamdoRyu/GRAVIT/issues/313' },
        { label: 'V6 마이그레이션', url: 'https://github.com/SamdoRyu/GRAVIT/blob/499289bff91f51dfc0fea1a00f737d1de1cea653/backend/src/main/resources/db/migration/V6__help_request_agenda_withdraw.sql' },
      ],
    },
    {
      id: 'contract',
      title: '계약 우선 개발: 4인과 여러 AI 세션이 같은 기준으로 개발하기',
      problem:
        '프론트 2명, 백엔드 2명, 여러 Claude Code 세션이 동시에 작업했습니다. 그래서 필드명, 에러 코드, 상태 전이가 서버, mock, 화면에서 어긋날 위험이 컸습니다.',
      constraints: '개발 기간은 약 10일이었고, 중간에 역할을 두 번 재배분했습니다. 계약 문서는 문서 담당자인 내가 고쳤습니다.',
      decision:
        '계약 문서의 기준 커밋 SHA를 README와 CLAUDE.md에 고정했습니다. 계약이 바뀌면 문서 PR → SHA 갱신 PR → 코드 PR 순서로만 반영했습니다. Java DTO, TS 타입, 예시 JSON은 한 PR에서 함께 바꿨습니다.',
      implementation:
        '프론트와 백엔드 양쪽 테스트가 예시 JSON 왕복을 검사합니다. NoRankingFieldsTest는 record·엔티티 필드와 예시 JSON 키를 자동으로 스캔해 사람별 합계·순위 필드를 막습니다. DTO 목록을 손으로 등록하면 새 DTO가 빠질 수 있어서 자동 스캔을 골랐습니다.',
      verification: 'main 보호 규칙으로 CI 2개 통과와 승인 1명을 필수로 걸었습니다. 최신 main에서 프론트 계약 테스트는 488/488입니다.',
      result: 'PR 203개가 모두 병합됐고 열린 이슈는 0입니다. 계약 변경은 문서 → SHA → 코드 순서로 추적됩니다.',
      tradeoffs: 'SHA 갱신 PR만 9개일 만큼 문서 운영 비용이 들었고, 담당자 한 명이 병목이었습니다. 이름 기반 검사는 이름이 평범한 사람별 맵은 잡지 못합니다.',
      evidence: [
        { label: 'PR #79', url: PR(79) },
        { label: 'PR #243', url: PR(243) },
        { label: '계약 변경 이력', url: 'https://github.com/SamdoRyu/GRAVIT/blob/499289bff91f51dfc0fea1a00f737d1de1cea653/docs/README.md' },
      ],
    },
  ],
  checks: [
    { item: '최신 main CI', state: 'verified', note: '프론트·백엔드 job 성공, 계약 테스트 488/488, oxlint 오류 0' },
    { item: '백엔드 테스트', state: 'partial', note: '@Test 723개(정적 집계), CI 로그에 개수가 출력되지 않음' },
    { item: 'Snapshot 성능 수치', state: 'partial', note: '로컬 1대 · 합성 데이터 · 3회 중앙값, 원본 로그 미공개, main 재측정 안 함' },
    { item: '실제 GitHub 연동', state: 'partial', note: '리허설 레포로 원본 대조 1회 수동 확인' },
    { item: 'E2E (Playwright 36 spec)', state: 'open', note: 'CI에서 실행하지 않음, 실행 보고서 없음' },
    { item: '배포·실사용', state: 'open', note: '2026-11-09 팀 결정으로 배포하지 않음' },
  ],
  limits: [
    '실사용·운영 지표가 없고, 실제 GitHub 데이터로 찍은 화면도 없습니다. 서버 캡처는 시연용 seed 데이터입니다.',
    '3D 프론트는 기존 데모를 옮겨 와서 시작했습니다.',
    '팀 전원이 Claude Code를 병렬로 썼습니다. 내 PR도 AI 보조로 작성했습니다.',
  ],
  next: [
    'k6 스크립트와 측정 원본을 레포에 올려 재현할 수 있게 하고, medium p99 악화 원인 규명',
    'E2E 스모크를 CI에 포함',
    '여러 팀을 받을 때를 대비해 GitHub 조건부 요청(ETag)과 백오프 적용',
  ],
  links: [
    { label: '개발 저장소', url: 'https://github.com/SamdoRyu/GRAVIT' },
    { label: '기획·설계 문서', url: 'https://github.com/SamdoRyu/docs-for-PJ-review' },
    { label: '소개 사이트 저장소', url: 'https://github.com/SamdoRyu/gravit-showcase' },
    { label: '개인 발표 자료 (PDF)', url: 'https://drive.google.com/file/d/1vArfd0Sq-gXJm1w53cJGeE2-BqWr3wLi/view?usp=sharing' },
    { label: '팀 발표 자료 (PDF)', url: 'https://drive.google.com/file/d/1A6P4WZLk0UheDG1dzMKz_Z-SSaVs64AI/view?usp=sharing' },
  ],
  sources: ['scratchpad/analysis/gravit.md', 'GRAVIT@499289b', 'docs@0adf77c', 'showcase@239c21f'],
}
