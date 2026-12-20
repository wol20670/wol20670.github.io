import type { Project } from '../types'

// 저장소에 실제 학생 정보가 커밋돼 있어 정리 전까지 저장소·서비스 링크를 싣지 않는다.
export const newAcademy: Project = {
  slug: 'new-academy',
  name: 'New-Academy',
  nameKo: '학생 성적 관리 플랫폼',
  tagline: '소규모 학원의 학생 정보, 성적 분석, 과제 출제·제출·피드백을 다루는 서버 없는 웹 서비스',
  category: 'personal',
  period: '2026.07.15 ~ 07.28 개발 · 이후 운영 유지 · 12.14 보안 수정',
  team: '개인 (AI 코딩 에이전트 활용)',
  role: '요구사항 정의, 설계 결정, 배포·운영, 실사용 검증',
  status: '배포 · 운영 중 (Vercel + Supabase Free) · 선생님 1명, 학생 8명 사용',
  featured: false,
  order: 4,
  tint: '#2c8c86',
  stack: ['React 19', 'TypeScript', 'TanStack Query', 'Supabase (Postgres · Auth · Storage)', 'RLS', 'GitHub Actions'],
  summary:
    '선생님과 학생 역할이 나뉘는 학원용 웹 서비스입니다. 서버 코드 없이 Postgres 트리거, RLS, SECURITY DEFINER 함수가 비즈니스 규칙과 권한 경계를 맡습니다.',
  problem: '학원 규모에서는 서버를 따로 운영할 비용과 인력이 없습니다. 그래도 학생이 다른 학생의 성적이나 제출물을 볼 수 없게 막아야 했습니다.',
  highlights: [
    '운영 중 점검으로 찾은 권한 상승·무단 선생님 가입·제출 상태 위조를 멱등 마이그레이션으로 차단하고, 운영 DB 공격 시나리오 6건이 모두 막히는 것을 확인',
    '초대 코드 가입을 auth.users 트리거 하나로 원자 처리: 매칭 실패 시 가입 전체 롤백, 사용한 코드는 소멸',
    '실사용 중 발견한 스토리지 다운로드 장애를 SECURITY DEFINER 판정 함수로 수정',
    'Free 티어 일시정지를 keepalive 이중화로 방지: 40회 실행 모두 성공 (07.28 ~ 12.10)',
  ],
  keyFigure: { value: '40 / 40', label: 'keepalive 워크플로 성공 (2026.07.28 ~ 12.10)' },
  // 강사에게 받은 실사용 캡처(my-academy-xi.vercel.app, 리메이크 전 Firebase 버전). 학생 이름·학교·아이디·선생님 이메일은 회색으로 가림
  shots: [
    { src: 'img/new-academy-v1-analysis.jpg', alt: '선생님 화면. 왼쪽 학생 목록, 오른쪽에 선택한 학생의 과목별 성적 막대 그래프가 있다. 학생 이름, 학교, 아이디, 선생님 이메일은 회색으로 가려져 있다.', caption: '리메이크 전 Firebase 버전의 실사용 화면(2026년 3~5월 기록): 학생별 성적 분석. 점수는 실제 기록이고, 이름·학교·아이디·이메일만 가렸습니다.', kind: 'masked', badge: '리메이크 전 버전 · 실사용 데이터 · 이름·학교 가림' },
    { src: 'img/new-academy-v1-records.jpg', alt: '학업 기록 목록. 날짜, 과목, 점수, 코멘트가 카드로 이어진다. 왼쪽 학생 목록의 이름과 학교는 가려져 있다.', caption: '같은 버전의 학업 기록 화면. 2026년 7월 Supabase로 전면 리메이크하면서 이 데이터를 이관 스크립트로 옮겼습니다.', kind: 'masked', badge: '리메이크 전 버전 · 실사용 데이터 · 이름·학교 가림' },
    { src: 'img/new-academy-v1-homework.jpg', alt: '숙제 등록 폼. 제목, 설명, 마감일, 대상 학생, 첨부 파일 입력이 있다.', caption: '같은 버전의 숙제 등록 화면: 대상 학생과 첨부 파일(PDF·이미지)을 지정합니다.', kind: 'masked', badge: '리메이크 전 버전 · 실사용 데이터 · 이름·학교 가림' },
  ],
  architecture: {
    lanes: [
      { label: '브라우저 (Vercel)', nodes: ['React SPA', 'RequireRole (teacher | student)', 'TanStack Query'] },
      { label: 'Supabase', nodes: ['Auth → !handle_new_user 트리거', '!Postgres RLS · 상태 가드 트리거', '!Storage private · 서명 URL 10분'] },
      { label: '운영', nodes: ['!GitHub Actions keepalive (월·목)', '외부 cron 2차', 'pg 기반 수동 백업'] },
    ],
    edges: ['supabase-js · 사용자 JWT', 'keepalive RPC · 백업'],
    caption: '서버 코드가 없습니다. 노란 칸의 트리거, RLS, SECURITY DEFINER 함수가 권한 경계 역할을 합니다.',
  },
  contribution: {
    mine: ['요구사항 정의와 역할·데이터 모델 결정', '실사용 검증에서 장애 발견 후 수정 지시, 운영 비용 결정(Pro 업그레이드 보류)', 'Supabase·Vercel 구성, SQL 마이그레이션 적용, keepalive와 백업 운영'],
    team: ['17개 커밋 모두 Claude 공동 작성 표기가 있습니다. 구현 코드는 AI 코딩 에이전트가 작성했습니다.'],
  },
  cases: [
    {
      id: 'hardening',
      title: '운영 중인 서비스의 권한 약점을 실데이터를 지키며 고치기',
      problem:
        '정적 점검에서 네 가지 약점을 찾았습니다. 학생이 자기 profiles.role을 teacher로 바꿀 수 있었고, 누구나 선생님으로 가입할 수 있었습니다. 초대 코드는 6자리 숫자에 만료가 없었고, 학생이 제출을 처음부터 검사완료 상태로 넣을 수 있었습니다. role은 학생 등록과 학습지 스토리지 정책이 쓰므로 권한 상승이었습니다.',
      constraints:
        '실사용 데이터가 있는 운영 DB라 스키마를 다시 만들 수 없고 멱등 마이그레이션만 쓸 수 있었습니다. 마이그레이션을 먼저 실행해도 이미 배포된 프론트가 깨지지 않아야 했습니다. 서버 코드가 없어 규칙은 DB 정책과 트리거로만 강제할 수 있습니다.',
      decision:
        'profiles update 정책을 지웠습니다(앱은 profiles를 읽기만 합니다). 가입 트리거는 학생만 받고, 선생님은 학생으로 가입시킨 뒤 SQL로 승격합니다. 초대 코드는 헷갈리는 글자를 뺀 8자리 영숫자와 7일 만료로 바꾸고 재발급 버튼을 두었습니다. 제출 insert는 BEFORE INSERT 트리거가 상태와 피드백 초기값을 강제합니다.',
      implementation:
        'migration-005는 drop policy if exists, add column if not exists, create or replace로 멱등하게 썼습니다. invite_expires_at의 기본값(now() + 7일) 덕분에 옛 프론트가 만든 학생도 만료가 채워지고, 이미 발급된 미연동 코드는 실행 시점 기준 7일로 채웠습니다. 기존 6자리 코드는 만료 전까지 받습니다. schema.sql 정본도 같은 내용으로 맞췄습니다.',
      verification:
        '운영 DB에 적용된 정책·컬럼·트리거를 조회로 확인한 뒤, 테스트 계정 세션과 anon 키로 공개 API에 직접 공격 요청을 보냈습니다. 화면 검증을 거치지 않는 공격자와 같은 조건입니다. 학생의 role 변경은 0행, 선생님 가입과 role 없는 가입은 실패(생긴 계정 0개), 검사완료·피드백을 넣은 제출은 submitted와 null로 저장, 만료 코드는 검증 false와 가입 실패였습니다. 대조군으로 만료 전 6자리 코드는 true였습니다. 로컬 dev 서버(운영 DB)와 Playwright로 학생 등록, 코드 재발급, 소문자 코드 가입, 과제 제출 흐름도 확인했고, typecheck와 lint가 통과했습니다. 테스트 데이터를 지운 뒤 테이블별 행 수가 시작 전 기준선과 같았습니다.',
      result: '공격 시나리오 6건이 모두 막혔고 대조군 1건은 정상 동작했습니다. RLS 정책은 22개에서 21개(public 13 · storage 8)가 됐습니다. 기존 실사용 데이터는 건드리지 않았습니다.',
      tradeoffs:
        '초대 코드 검증 함수는 가입 전 화면에서 써야 해서 anon에 열려 있고 시도 제한이 없습니다. 무차별 대입은 코드 길이와 7일 만료에 기댑니다. RLS 자동 테스트가 없어 회귀를 사람이 확인해야 합니다. 화면 흐름은 로컬 dev 서버에서 확인했고, 배포된 사이트는 배포 성공만 확인했습니다.',
      evidence: [],
    },
    {
      id: 'invite',
      title: '서버 없이 DB가 강제하는 초대 코드 계정 연동',
      problem:
        '학생 계정을 담당 선생님과 미리 등록된 학생 정보(기존 성적 포함)에 안전하게 연결해야 했습니다. 클라이언트가 "가입 → 학생 행 갱신"을 차례로 하면 중간 실패, 코드 재사용, 동시 가입 문제가 생깁니다.',
      constraints: '백엔드 서버가 없고 이메일도 보낼 수 없는 환경이었습니다. 로그인은 아이디를 가상 이메일로 바꿔 처리합니다.',
      decision: 'auth.users AFTER INSERT 트리거(SECURITY DEFINER) 안에서 조건부 UPDATE를 합니다. 매칭이 0건이면 예외를 던져 가입 전체를 롤백합니다.',
      implementation:
        '사용한 초대 코드는 null로 바꿔 소멸시킵니다. auth_user_id is null 조건과 UNIQUE 제약으로 재사용을 막습니다. 코드는 crypto.getRandomValues로 생성합니다.',
      verification: '자동 테스트는 없고, 실계정으로 가입 흐름을 수동 확인했습니다.',
      result: '학생 행과 계정이 1:1로 연결되고, 실패하면 부분 상태가 남지 않습니다.',
      tradeoffs: '처음에는 초대 코드에 만료가 없었습니다. 8자리·7일 만료와 재발급은 12월 보안 수정에서 넣었습니다(위 사례).',
      evidence: [],
    },
    {
      id: 'storage',
      title: '실사용에서 드러난 스토리지 권한 장애 수정',
      problem: '배포 후 실사용 검증에서 선생님과 학생 사이 파일 다운로드가 양방향 모두 400으로 실패했습니다. 한글 파일명 업로드도 실패했습니다.',
      constraints: '운영 DB에 실데이터가 있어서 스키마를 다시 만들 수 없었습니다. 멱등 마이그레이션만 쓸 수 있었습니다.',
      alternatives: 'public 버킷(보안 포기), 학생 테이블 RLS 완화(다른 학생 행 노출), SECURITY DEFINER 판정 함수를 비교했습니다.',
      decision: '접근 판정을 SECURITY DEFINER 함수로 옮기고, 스토리지 키는 고정 이름으로, 원본 파일명은 컬럼에 저장했습니다.',
      implementation: 'migration-003에서 판정 함수와 누락된 삭제 정책을 추가했습니다. 다시 제출하면 같은 키로 upsert되므로 고아 파일이 생기지 않습니다.',
      verification: '실계정으로 한글 파일명 업로드, 양방향 다운로드, 삭제 정리를 다시 확인했습니다(수동).',
      result: '파일 공유 기능이 복구됐습니다.',
      tradeoffs: 'SECURITY DEFINER는 RLS를 우회하므로 함수 로직 자체가 보안 경계가 됩니다. 판정 범위를 더 좁혀야 합니다.',
      evidence: [],
    },
    {
      id: 'free-tier',
      title: 'Free 티어로 서비스 유지하기: 일시정지 방지, 용량 경보, 백업',
      problem: '방학 동안 사용이 없자 Supabase에서 일시정지 예고 메일이 왔습니다. 스토리지는 1GB이고 자동 백업도 없었습니다.',
      constraints: '월 $25 Pro 플랜은 쓰지 않기로 했습니다. GitHub Actions 스케줄은 60일 동안 커밋이 없으면 꺼지고, 로컬에는 Docker가 없었습니다.',
      alternatives: 'Pro 업그레이드(보류), Actions 단독(60일 문제로 외부 cron 병행), supabase db dump(Docker 필요로 기각)를 검토했습니다.',
      decision: 'keepalive RPC를 Actions와 외부 cron 두 곳에서 호출합니다. 응답에는 상태, 스토리지 사용률, 고아 파일 수만 담습니다.',
      implementation: '스토리지 사용률이 70%면 경고, 85%면 실패 처리해 메일을 받습니다. 업로드 이미지는 브라우저에서 압축하고, pg로 직접 접속해 데이터를 백업합니다.',
      verification: 'keepalive 워크플로 40회 실행이 모두 성공했습니다(2026.07.28 ~ 12.10, GitHub Actions 기록).',
      result: '커밋이 없던 약 4.5개월 동안 DB가 일시정지 없이 응답했습니다.',
      tradeoffs: '백업은 수동이고 스토리지와 인증 데이터가 빠져 있습니다. 복원 절차는 아직 리허설하지 않았습니다.',
      evidence: [],
    },
  ],
  checks: [
    { item: '배포', state: 'verified', note: 'Vercel Production 배포 13건, 서비스 응답 확인' },
    { item: '운영 유지', state: 'verified', note: 'keepalive 40회 성공 (GitHub Actions)' },
    { item: '실사용 검증', state: 'partial', note: '실계정 수동 확인 기록 (커밋 메시지)' },
    { item: '자동 테스트', state: 'open', note: '없음' },
    { item: '접근 제어 보강', state: 'partial', note: '운영 DB 공격 시나리오 6건 차단 · 대조군 1건 정상 (2026-12-14 자체 검증 기록, 저장소 밖)' },
  ],
  limits: ['자동 테스트가 없습니다.', '백업이 수동이고 복원 리허설을 하지 않았습니다.', '구현 코드는 AI 코딩 에이전트가 작성했습니다.'],
  next: ['이번 공격 시나리오를 RLS 자동 테스트(pgTAP 등)로 고정', '백업 자동화와 복원 리허설'],
  links: [],
  sources: ['scratchpad/analysis/new-academy.md', 'New-Academy@dce1e54'],
}
