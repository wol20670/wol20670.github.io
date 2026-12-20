import type { Project } from '../types'

const PR = (n: number) => `https://github.com/tuktak-lab/Keepsy/pull/${n}`
const K = 'https://github.com/tuktak-lab/Keepsy/blob/b1a3d9062260ccb5d6968b5cf08b24d505c4ae29/'
const D = 'https://github.com/tuktak-lab/docs/blob/0177a888a9f6381ab0aec75e261c3a2ba82028c5/'

export const keepsy: Project = {
  slug: 'keepsy',
  name: 'Keepsy',
  nameKo: '고객의 취향 · 사진 · 메모를 잘 간직하는 뷰티샵 CRM',
  tagline: '뷰티샵의 고객 기록, 재방문 기간 예측, 캠페인과 성과 추적을 하나로 묶은 CRM',
  category: 'team',
  period: '2026.11.19 ~ 12.03 (기획 포함, 구현 11일) · 12.14 결제 정합성 보완',
  team: '5인 (백엔드 3 · 프론트엔드 2)',
  role: '백엔드: 고객·재방문 예측·캠페인 작성 도메인, 결제 동시성·멱등성 보완, 결정 기록과 최종 검증 총괄',
  status: '결제 정합성 보완까지 반영(2026-12-14) · 배포하지 않음 · 모의 데이터로 시연',
  featured: true,
  order: 2,
  tint: '#8a4058',
  stack: ['Java 21', 'Spring Boot 4.2', 'Spring Data JPA', 'Spring Security', 'MySQL 8.4', 'Flyway', 'Next.js (정적 빌드)', 'React 19', 'TypeScript'],
  summary:
    '시술 기록을 남기면 고객별·시술별 다음 방문 기간을 계산합니다. 주기가 다가온 고객에게 캠페인을 보내고, 재예약과 재방문 성과를 대조군과 비교합니다. 문자는 실제로 보내지 않고 가상 발송기로 확인합니다.',
  problem:
    '고객 정보가 인스타그램, 카카오톡, 예약 앱에 흩어지고 직원 기억에 의존하면 재방문 시점을 놓칩니다. 이 문제 정의는 매장 인터뷰 없이 조사와 가정으로 세운 것입니다.',
  highlights: [
    '결제 수정·취소 동시 요청의 변경 유실을 재현해 행 잠금으로 20/20 → 0/20, 마감 재시도 이중 결제는 Idempotency-Key로 차단',
    '재방문 예측 도메인 전체 설계·구현: 규칙 기반 통계식, 상태 분류, 관리 우선순위',
    '개인정보 파기와 통계 보존을 세 도메인에 걸친 한 트랜잭션으로 처리',
    '시간순 재생 시드(고객 3,000명)로 EXPLAIN ANALYZE 측정 후 효과가 확인된 인덱스 2개만 추가',
  ],
  keyFigure: { value: '20 → 0', label: '결제 수정·취소 동시 20라운드 중 변경이 사라진 라운드 (테스트 DB)' },
  shots: [
    { src: 'img/keepsy-insights.jpg', alt: '재방문 관리 화면. 주기 도래 1009명 목록과 예상 방문 기간, 다음 액션 버튼', caption: '재방문 관리: 상태별 고객과 예상 방문 기간, 관리 우선순위 정렬', kind: 'real' },
    { src: 'img/keepsy-customer-summary.jpg', alt: '고객 상세 화면. 방문 요약과 시술 카테고리별 예측 기간', caption: '고객 상세: 시술 카테고리별 예측과 방문 리듬', kind: 'real' },
    { src: 'img/keepsy-campaign-new.jpg', alt: '새 캠페인 작성 화면. 대상 선정과 자동 제외, 대조군 설정', caption: '캠페인 작성: 대상 미리 계산, 자동 제외, 대조군', kind: 'real' },
    { src: 'img/keepsy-campaign-detail.jpg', alt: '캠페인 결과 화면. 전환 퍼널과 대조군 비교', caption: '캠페인 결과: 퍼널과 대조군 비교 (모의 데이터)', kind: 'real' },
    { src: 'img/keepsy-virtual-phone.jpg', alt: '가상 휴대폰 화면에 표시된 광고 문자', caption: '가상 발송 확인 화면: (광고) 표기와 수신거부 문구 자동 삽입', kind: 'real' },
    { src: 'img/keepsy-dashboard.jpg', alt: '대시보드. 전체 고객, 주기 도래, 이번 주 예약, 상태 도넛 차트', caption: '대시보드', kind: 'real' },
  ],
  architecture: {
    lanes: [
      { label: '브라우저', nodes: ['Next.js 정적 빌드', 'api.ts: CSRF · 오류 코드 처리', '근무자 PIN 재인증 창'] },
      { label: 'Spring Boot (도메인 패키지)', nodes: ['Security: 매장 세션 · PIN · FeatureGuard', '!customer: 등록 · 동의 · 사진 · 파기', '!prediction: 기간 계산 · 상태 · 우선순위', '!campaign: 대상 · 대조군 · 문구', 'reservation · visit · analytics', '스케줄러: 예약 발송 · 가상 발송기'] },
      { label: '저장소', nodes: ['MySQL 8.4 · Flyway V1~V18', '모든 테이블 shop_id 격리', '사진: 로컬 + HMAC 서명 URL'] },
    ],
    edges: ['REST · 세션 쿠키', 'JPA · JDBC Projection'],
    caption: '노란 칸이 직접 구현한 도메인입니다. 인증·권한, 발송 파이프라인, 시술 마감 트랜잭션은 다른 팀원이 구현했습니다. 도메인 사이에는 엔티티 import 없이 ID와 port 인터페이스로만 연결합니다.',
  },
  contribution: {
    mine: [
      '결제 동시성·멱등성 보완(팀 합의 후): 수정·취소·방문 삭제 행 잠금(#691), 마감 Idempotency-Key와 V19(#692), 재현 테스트 먼저 작성',
      '재방문 예측 패키지: 기간 계산(#146), 상태 분류(#148), 우선순위와 SQL 판(#149, #275), 재계산(#197), 스냅샷 정합성(#381)',
      '고객 도메인 대부분: 등록·검색·상세, 동의 이력, HMAC 서명 URL 사진(#152), 파기(#293), CSV 일괄 등록(#297)',
      '캠페인 작성 쪽: 대상 선정·자동 제외(#272), 대조군 고정(#277), 광고 표기·SMS/LMS 바이트 계산(#147)',
      '직원별 성과 API(#578), 시술 카테고리 매장별 관리와 V14 데이터 이전(#552)',
      '테스트 전용 DB 격리(#355), 시간순 재생 시드 생성기(#380), 측정 기반 인덱스(#397)',
      '결정체크리스트 최다 작성(A3 권한 구조, F1~F18), API 필드 계약 PR 약 25개, 문서 CI, 최종 검증 기록 3회',
      '소개 사이트(Keepsy-Showcase) 단독 제작',
    ],
    shared: [
      'Audit v2 백로그 이슈(#330~#354)를 재현 절차·완료 조건과 함께 작성하고 분배. 갱신 유실·잠금 순서·PIN 우회 수정은 팀원이 구현',
      '캠페인 중복 발송 방지: 조건부 UPDATE + 고유 제약을 결정으로 기록, 구현과 동시성 테스트는 팀원',
      'CRM 전체 흐름 통합 테스트: 이슈 작성은 본인, 구현은 팀원(#386)',
    ],
    team: [
      '예약·시술 마감·결제·대시보드, 인증·권한, 발송 파이프라인, 프론트 전 화면',
      '마감 폼의 Idempotency-Key 전송(#693, tjtndud2)',
      '백엔드 테스트 745개 · 프론트 단위 테스트 255개 통과 기록 (최종 검증 문서)',
    ],
  },
  cases: [
    {
      id: 'payment',
      title: '결제가 동시 변경과 재시도에서 깨지지 않게: 행 잠금과 멱등 키',
      problem:
        '결제 수정과 취소가 잠금 없이 결제를 읽었고, Hibernate는 모든 칼럼을 UPDATE합니다. 그래서 둘이 동시에 오면 한쪽 변경이 사라졌습니다(취소가 되살아나거나 수정 금액이 옛 값으로). 마감 저장은 완료된 예약에 다시 오면 추가 결제로 처리해, 응답을 못 받은 재시도나 더블클릭이 이중 결제가 됐습니다.',
      constraints:
        '팀 프로젝트 종료 뒤 팀 합의로 고친 작업이라 기존 API와 화면이 그대로 동작해야 했습니다. 결제·마감 코드는 다른 팀원이 작성해 그 팀원의 리뷰를 받았습니다. 기존 마감·방문 잠금 순서(#336 · #337)와 교착이 없어야 했습니다.',
      alternatives:
        '동시 변경은 @Version(낙관적 잠금)을 검토했습니다. 화면에 열어 둔 옛 값 덮어쓰기까지 막지만 클라이언트가 버전을 받아 다시 보내야 해서 계약과 프론트가 바뀝니다. 멱등 키는 별도 키 테이블에 응답을 저장하는 방식을 검토했습니다.',
      decision:
        '수정·취소·방문 삭제가 결제 행을 PESSIMISTIC_WRITE로 잠그게 해 코드베이스의 기존 잠금 방식에 맞췄습니다. 마감에는 선택 헤더 Idempotency-Key를 받고, 키를 결제 행의 request_key 칼럼에 둬 키와 결제가 같은 트랜잭션에 저장되게 했습니다.',
      implementation:
        '잠금 순서는 방문 삭제가 고객 → 방문 → 결제, 수정·취소는 결제 행 하나만이라 순환이 없습니다. 마감은 예약 잠금 직후, 확정/완료 분기 전에 같은 매장·키의 결제를 잠금 읽기로 찾아 있으면 그 방문 ID를 돌려줍니다. 같은 키인데 예약·금액·결제 수단이 다르면 409입니다. Flyway V19로 UNIQUE(shop_id, request_key)를 두어 잠금이 빠진 경로의 안전망으로 삼았습니다. 헤더가 없으면 기존과 같게 동작합니다.',
      verification:
        '고치기 전에 재현 테스트부터 작성해 실패를 확인했습니다. 수정·취소를 CountDownLatch로 동시에 출발시킨 20라운드, 방문 삭제와 수정의 순서를 고정한 테스트, 멱등 키 경계 8가지(순차·동시 재시도, 헤더 없음, 다른 키, 다른 금액, 다른 예약, 방문 삭제 뒤, 키 형식)를 실제 MySQL에서 돌렸습니다. 전체 빌드는 테스트 755개가 통과했습니다.',
      result:
        '수정·취소 동시 20라운드에서 한쪽 변경이 사라진 라운드가 20/20(취소 유실 12 · 금액 유실 8)에서 0/20이 됐습니다. 같은 키로 순차·동시에 두 번 마감해도 결제는 1건입니다. 멱등성 테스트는 8개 중 7개 실패에서 8개 통과가 됐습니다.',
      tradeoffs:
        '화면에 열어 둔 옛 값으로 덮어쓰는 경우는 막지 않습니다. 같은 키가 다른 예약에서 동시에 오는 경로(교착 → 409)는 재현하지 않았고, 결제 잠금 조회의 인덱스 선택은 EXPLAIN으로 확인하지 못했습니다. 응답을 못 받은 저장 뒤 금액을 바꿔 다시 보내면 409가 나므로 화면 안내가 필요합니다.',
      evidence: [
        { label: 'PR #691', url: PR(691) },
        { label: 'PR #692', url: PR(692) },
        { label: 'PR #693 (프론트, tjtndud2)', url: PR(693) },
      ],
    },
    {
      id: 'prediction',
      title: '규칙 기반 재방문 기간 예측: 설명할 수 있고 테스트할 수 있게',
      problem:
        '고객마다, 시술마다 재방문 주기가 다릅니다. 기록이 1~2회뿐인 고객도 예측해야 했습니다. 인사이트, 대시보드, 고객 목록 필터, 캠페인 대상이 모두 같은 예측값을 써야 했습니다.',
      constraints:
        '실데이터가 없어 학습형 모델을 쓸 수 없었습니다. 원장이 "약 3~4주"처럼 이해할 수 있는 기간이어야 했습니다. 상태는 야간 배치 없이 조회 시점 날짜로 계산합니다(결정 A12).',
      alternatives: '결정 A7에서 전체 간격 평균, 중앙값, 고정 폭 ±1주를 비교했습니다. 세부 보완에서는 표본/모집단 표준편차, 반올림/내림·올림을 비교했습니다.',
      decision:
        '방문 3회 이상이면 최근 5개 간격 평균 ± 모집단 표준편차(최소 ±3일)를 씁니다. 2회면 실제 간격과 기본 주기를 절충하고, 1회면 기본 주기를 씁니다. 시작일은 내림, 종료일은 올림으로 주기 도래를 놓치지 않게 했습니다. 예측은 시술 카테고리별로 따로 냅니다.',
      implementation:
        'Spring과 DB가 없는 순수 클래스 NextVisitCalculator가 정수 산술과 EPSILON으로 경계를 처리합니다. 그 뒤로 PredictionStatusClassifier, ManagementPriority, PredictionAppService 순서로 이어집니다. PredictionAppService는 배치 조회와 saveAll로 재계산합니다. 목록·캠페인용 SQL 판 규칙은 prediction 패키지 한곳에 모았습니다.',
      verification:
        '기간 계산 17개, 상태 분류 8개 단위 테스트로 경계일, 순서가 섞인 입력, 종료 신호 조합을 고정했습니다. 실제 MySQL로 도는 서비스 테스트 8개가 있습니다. 스냅샷 중복 문제는 재현 테스트 4개가 실패하는 것을 먼저 확인한 뒤 고쳤습니다.',
      result: '인사이트, 대시보드, 캠페인 대상이 같은 규칙을 공유합니다. 모의 데이터 적중률은 25.3%지만 시드 생성 방식의 영향이 커서 알고리즘 성능 근거로 쓰지 않습니다.',
      tradeoffs: '설명 가능성과 테스트 용이성을 얻은 대신 예측력은 검증하지 못했습니다. 같은 규칙이 Java와 SQL 두 곳에 있고, 둘의 동기화는 주석 규약에만 의존합니다.',
      hindsight: '실데이터가 생기면 A7에서 후보였던 중앙값 방식과 백테스트로 비교하고, Java·SQL 두 구현이 같은 결과를 내는지 비교 테스트를 추가하겠습니다.',
      evidence: [
        { label: 'PR #146', url: PR(146) },
        { label: 'PR #148', url: PR(148) },
        { label: 'PR #381', url: PR(381) },
        { label: 'NextVisitCalculator.java', url: K + 'backend/src/main/java/com/tuktaklab/keepsy/prediction/NextVisitCalculator.java' },
      ],
    },
    {
      id: 'deletion',
      title: '개인정보는 지우고 통계는 남기는 고객 파기',
      problem:
        '파기 의무에 따라 고객 식별 정보, 메모, 사진은 지워야 합니다. 하지만 매출, 방문, 예측 스냅샷, 캠페인 통계는 남아야 했습니다. 이 데이터는 예약, 예측, 캠페인 세 도메인에 걸쳐 있었습니다.',
      constraints: '도메인 간 엔티티 import는 금지라 port만 쓸 수 있었습니다. 처리는 한 트랜잭션이어야 하고, 사진 파일은 DB 밖에 있습니다. 동시에 들어오는 예약 생성과도 경쟁할 수 있었습니다.',
      decision:
        'CustomerDeletionReferences port로 세 도메인의 정리 작업을 한 트랜잭션에서 호출합니다. 예약 확정분 취소, 현재 예측 삭제(스냅샷 유지), 발송 기록의 번호와 본문 비우기(결과 유지)가 여기에 들어갑니다. 고객 행은 DELETED로 남기고 식별 칸만 NULL로 비웁니다.',
      implementation:
        '정정 동의 행의 FK 때문에 DELETE … ORDER BY id DESC로 지웁니다. 예약 쪽 고객 조회에 FOR SHARE를 더해, 파기가 커밋된 뒤 들어온 예약은 not_found가 되게 했습니다. 사진 파일은 커밋 뒤에 삭제합니다.',
      verification:
        '파기 테스트 4개와 보관기간 만료 테스트 3개를 작성했습니다. 이후 Audit에서 방문 메모 파기가 빠진 것을 찾아 수정했습니다(#367). 파기와 예약 생성의 동시 실행은 재현하지 않았다고 PR에 적었습니다.',
      result: '식별 정보는 사라지고 매출·방문·캠페인 통계는 그대로 집계됩니다.',
      tradeoffs: '고객 행이 남는 소프트 파기입니다. 동시 실행 시나리오는 테스트로 확인하지 못했습니다.',
      evidence: [
        { label: 'PR #293', url: PR(293) },
        { label: 'PR #367', url: PR(367) },
        { label: '결정체크리스트 F61', url: D + '%EA%B2%B0%EC%A0%95%EC%B2%B4%ED%81%AC%EB%A6%AC%EC%8A%A4%ED%8A%B8.md' },
      ],
    },
    {
      id: 'seed-index',
      title: '시간순 재생 시드 생성기와 측정으로 고른 인덱스',
      problem:
        '시연, 지표 검증, 성능 점검(고객 3,000명 기준)에 쓸 데이터가 없었습니다. 방문을 한꺼번에 넣으면 과거 시점의 예측에 미래 방문이 섞였습니다.',
      constraints: '업무 로직을 우회하지 않고 실제 서비스 경로로 데이터를 만들어야 했습니다. 같은 seed면 같은 결과가 나와야 했고, 개발 DB는 보호해야 했습니다.',
      alternatives:
        '데이터 위치는 테스트 DB(사라짐)와 개발 DB(조건 위반)를 버리고 데모 전용 DB를 골랐습니다. 대조군 재현은 SQL 재배정 대신 RandomGenerator 빈 주입을 택했습니다. 고객 수는 이탈률 조정 대신 목표선 추종으로 맞췄습니다. 이탈률 조정은 ±10% 넘게 흔들렸습니다.',
      decision: '가변 Clock을 이벤트 시각으로 옮기며 예약, 취소, 노쇼, 마감, 캠페인을 실제 서비스로 호출해 3년치를 재생합니다.',
      implementation:
        'SeedGenerator는 ./gradlew seedDemo로 실행합니다. DB 이름이 _demo로 끝나는지 강제하고 SELECT DATABASE()로 한 번 더 확인합니다. 그 다음 perf 시드에서 인덱스 후보 5개를 임시로 적용해 EXPLAIN ANALYZE와 performance_schema로 비교했습니다.',
      verification:
        '같은 seed로 두 번 돌려 집계가 같은지 테스트했습니다. 측정은 워밍업 3회 후 10회 중앙값으로 했습니다. API 중앙값이 ±30% 흔들려서 판단은 SQL 단위로 했습니다.',
      result:
        '효과가 확인된 인덱스 2개만 V12로 추가했습니다(신규 고객 집계 SQL 15.5~16.3ms → 4.2ms). access_log 인덱스는 DELETE가 296 → 374ms로 느려져 제외했습니다. 이 시드가 최종 시연 DB가 됐습니다.',
      tradeoffs: '시드 생성이 12분 넘게 걸립니다. 측정은 한 PC, 단일 사용자, 모의 데이터 조건이고 동시 부하는 재지 않았습니다.',
      evidence: [
        { label: 'PR #380', url: PR(380) },
        { label: 'PR #397', url: PR(397) },
        { label: 'PR #355 (테스트 DB 격리)', url: PR(355) },
      ],
    },
  ],
  checks: [
    { item: '최신 main CI', state: 'verified', note: '#691 · #692 · #693 backend·frontend job 성공' },
    { item: '결제 동시성·멱등성', state: 'verified', note: '재현 테스트 변경 전 실패 → 변경 후 통과 (PR 본문 기록, 테스트 DB)' },
    { item: '테스트 통과 수', state: 'partial', note: '백엔드 755 (#692 PR의 전체 빌드 기록) · 프론트 255 (팀 최종 검증 문서), CI 로그로 개수 미확인' },
    { item: '성능 수치', state: 'partial', note: 'perf 시드 · 한 PC · 단일 사용자 측정' },
    { item: 'API 계약', state: 'partial', note: 'OpenAPI·계약 테스트 없음, 마크다운 계약을 코드와 3회 수동 전수 대조' },
    { item: 'E2E', state: 'open', note: '프론트 E2E 자동화 없음, 수동 브라우저 검증 기록만' },
    { item: '배포·실매장 사용', state: 'open', note: '배포하지 않음, 실제 문자 발송 없음, 모든 수치는 모의 데이터' },
  ],
  limits: [
    '화면에 열어 둔 옛 값으로 결제를 덮어쓰는 경우는 막지 않습니다(@Version 미적용).',
    '소개 사이트의 Guided Demo는 서버·DB 없이 브라우저 상태로 흉내 낸 체험이고, 실제 CRM 구현 범위가 아닙니다.',
    '팀 전원이 Claude Code를 사용했습니다. 내 PR도 AI 보조로 작성했습니다.',
  ],
  next: ['같은 키·다른 예약 동시 요청(교착 → 409) 재현 테스트와 결제 잠금 조회 EXPLAIN 확인', '응답 유실 뒤 금액을 바꾼 재전송(409) 화면 안내', '프론트 E2E 도입'],
  links: [
    { label: '개발 저장소', url: 'https://github.com/tuktak-lab/Keepsy' },
    { label: '기획·설계 문서', url: 'https://github.com/tuktak-lab/docs' },
    { label: '소개 사이트', url: 'https://tuktak-lab.github.io/Keepsy-Showcase/' },
    { label: '개인 발표 자료 (PDF)', url: 'https://drive.google.com/file/d/1aKk8-GInp7bsPNTvKaiwIv0fqzalFXM8/view?usp=sharing' },
    { label: '팀 발표 자료 (PDF)', url: 'https://drive.google.com/file/d/1-cyMDIPvlL8xTMj2YeCCZgEuo2fp_81D/view?usp=sharing' },
  ],
  sources: ['scratchpad/analysis/keepsy.md', 'Keepsy@b1a3d90', 'Keepsy PR #691 · #692 · #693 (2026-12-14)', 'docs@0177a88', 'Showcase@1127b5d'],
}
