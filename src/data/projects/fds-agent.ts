import type { Project } from '../types'

const B = 'https://github.com/wol20670/Fintech-FDS-Agent/blob/9c1928a4282c1bd33652cb86cafa2e49246e989c/'
const OLD = 'https://github.com/wol20670/Fintech-FDS-Agent/blob/048edc608ef95a7abf453621fb4b83b38104ed9d/'

export const fdsAgent: Project = {
  slug: 'fds-agent',
  name: 'Fintech FDS-Agent',
  nameKo: '거래 사기 탐지 · 심사 API',
  tagline: '거래의 사기 위험을 실시간으로 평가하고, 위험 등급별 권고 조치와 SHAP 판단 근거를 함께 돌려주는 이상 거래 탐지 시스템',
  category: 'capstone',
  period: '2026.04 ~ 06 · 2026.12 재검증',
  team: '1인 개발 · 지도교수 자문',
  role: '모델 학습, 서빙 API, 대응 정책, 대시보드, 재검증(v3)',
  status: '최초 개발 종료 · 2026.12 재검증(v3) 반영',
  featured: false,
  order: 5,
  tint: '#c4553f',
  stack: ['Python', 'XGBoost', 'LightGBM', 'scikit-learn', 'imbalanced-learn', 'FastAPI', 'SHAP', 'Streamlit', 'SQLite', 'Docker'],
  summary:
    'PaySim 합성 거래 데이터 636만 건으로 XGBoost·LightGBM 스태킹 모델을 학습해 FastAPI 심사 API에 올렸습니다. 점수를 등급과 권고 조치 라벨로 바꾸고 SHAP 기여도와 함께 반환합니다. 2026년 12월 재점검에서 평가 누수와 학습-서빙 피처 불일치를 찾아, 시간 분할로 다시 학습하고 피처 계산을 한 모듈로 합쳤습니다.',
  problem: '정상 거래가 99.87%인 극단적 불균형 데이터에서 사기를 놓치지 않으면서, 판단 근거를 사람이 확인할 수 있는 형태로 함께 내야 했습니다.',
  highlights: [
    '평가 누수(test로 메타모델 학습)를 찾아 시간 분할·val 기반 스태킹으로 재학습: 시간 분할 test Recall 99.53%, Precision 100% (시드 3개 평균)',
    '학습과 서빙이 같은 피처 모듈을 쓰고, API 점수와 학습 경로 점수가 같은지 골든 테스트로 고정',
    '피처 제거 실험으로 성능 대부분이 "금액 ≈ 거래 전 잔액" 패턴에서 나온다는 한계를 수치로 확인 (PR-AUC 0.9998 → 0.9086)',
  ],
  keyFigure: { value: '99.53%', label: '시간 분할 test Recall, Precision 100% (PaySim · 시드 3개 평균)' },
  shots: [
    {
      src: 'img/fds-high.jpg',
      alt: '1,500만 원 전액 이체 심사 화면. 거래 차단 권고와 모델 점수 0.8353, 심사 사유, XGBoost SHAP 기여도 6개가 보인다.',
      caption: '잔액 1,500만 원을 전액 이체하자 모델 점수가 차단 기준을 넘었습니다. XGBoost에서 위험 점수를 가장 많이 높인 항목은 거래 후 예상 잔액이었습니다.',
      kind: 'real',
      badge: '실행 화면 · 모의 거래',
    },
    {
      src: 'img/fds-rule.jpg',
      alt: '잔액 87만 원인 계좌에서 200만 원 이체를 시도한 결과. 입력란에 잔액 초과 경고가 있고, 모델 점수는 0.0001이지만 잔액 초과 규칙 적용으로 거래 차단을 권고한다.',
      caption: '모델 점수는 0.0001이었지만 이체 금액이 잔액을 넘어 규칙으로 차단을 권고했습니다. 점수는 바꾸지 않고, 규칙이 적용됐다는 사실을 결과 아래에 따로 표시합니다.',
      kind: 'real',
      badge: '실행 화면 · 모의 거래',
    },
    {
      src: 'img/fds-logs.jpg',
      alt: '모의 거래 6건의 심사 이력과 서버 기록. 승인 2건, 추가 인증 1건, 차단 권고 3건이 표시된다.',
      caption: '같은 세션에서 실행한 모의 거래 6건입니다. 위험 등급과 권고 조치로 필터링하고 서버에 저장된 심사 사유를 확인할 수 있습니다.',
      kind: 'real',
      badge: '실행 화면 · 모의 거래',
    },
  ],
  architecture: {
    lanes: [
      { label: '오프라인 학습 (ml/train.py)', nodes: ['PaySim 636만 행 · SHA-256 고정', 'step 기준 시간 분할 70/15/15', 'train만 Under + SMOTE', 'XGBoost(GPU) · LightGBM', 'LR 메타모델 ← val 예측'] },
      { label: '서빙 (FastAPI)', nodes: ['Release에서 모델 받기 · SHA-256 검증', '공용 features.py', '점수 → 등급 → 대응 라벨', '잔액 초과 출금 규칙 차단', 'SHAP (XGBoost 기준)', '규칙 기반 폴백'] },
      { label: '확인', nodes: ['골든 테스트 18개 · 회귀 테스트 3개', 'Streamlit 대시보드', 'SQLite 원장 · 감사 로그'] },
    ],
    edges: ['manifest.json · .pkl', 'REST'],
    caption: '2026년 12월 재검증(v3) 뒤 구조입니다. 메타모델은 val 예측으로 학습하고, 학습과 서빙이 같은 피처 함수를 씁니다.',
  },
  contribution: {
    mine: [
      '데이터 처리, 피처 설계, 모델 학습 노트북',
      'FastAPI 심사 API, 모델 로더, 위험 등급·대응 매핑, SHAP 응답',
      'Streamlit 대시보드와 SQLite 감사 로그',
      '2026.12 재검증: 학습 스크립트, 공용 피처 모듈과 골든 테스트, 모델 SHA-256 검증, 지연 시간 벤치마크, Docker 재현 환경 (PR #1)',
      '2026.12 대시보드 정리: 시나리오 수취 가맹점 계좌가 DB에 없어 원장·감사 로그가 빠지던 문제와 잔액 초과 거래의 잘못된 소진율 사유를 고치고 회귀 테스트 추가',
    ],
    shared: ['지도교수 자문을 받으며 혼자 개발했습니다. 저장소 커밋은 모두 본인 계정입니다.'],
  },
  cases: [
    {
      id: 'leakage',
      title: '평가 누수를 찾아 시간 분할로 다시 검증하기',
      problem:
        '앙상블 성능(Recall 99.7%, Precision 96%)이 너무 높아 다시 확인했습니다. 메타모델(LogisticRegression)이 test 예측과 test 라벨로 학습되고, 같은 test로 평가되고 있었습니다. 기본 모델의 eval_set도 test였습니다.',
      constraints: '데이터에 시간 열(step)이 있는데 무작위 분할을 썼고, 피처 선택도 별도 검증 세트 없이 진행했습니다. 옛 결과와 같은 조건으로도 비교할 수 있어야 했습니다.',
      decision:
        'step 기준 시간 분할(앞 70% / 다음 15% / 마지막 15%)로 나누고, 메타모델과 차단 임계값은 val에서 정하며 test는 마지막에 한 번만 씁니다. 임계값 기준(val에서 Recall ≥ 0.99 중 Precision 최대)은 결과를 보기 전에 정했습니다. 비교를 위해 무작위 분할 결과도 함께 냈습니다.',
      implementation:
        '노트북 대신 ml/train.py가 분할, 리샘플링, 학습, 평가, 피처 제거 실험을 한 번에 돌리고 MODEL_CARD와 manifest(데이터·모델 SHA-256)를 만듭니다. 의존성은 lock 파일과 Dockerfile로 고정했습니다. 옛 노트북은 근거로 남겨 두었습니다.',
      verification:
        '시드 42·43·44로 반복해 평균과 편차를 냈습니다. 피처 제거 실험에서 잔액 파생 피처 2개를 빼면 같은 Recall에서 오탐이 0에서 약 1.2만 건으로 늘고, PR-AUC가 0.9998에서 0.9086으로 떨어졌습니다.',
      result:
        '시간 분할 test(스태킹): Recall 0.9953 ± 0.0009, Precision 1.0000, PR-AUC 0.9998, 차단 임계값 0.828. 옛 v2 수치(무작위 분할, 누수 있음)는 Recall 0.9976, Precision 0.9624였습니다.',
      tradeoffs:
        'PaySim은 시뮬레이션 데이터라 사기의 97.8%가 잔액 전액 이체이고, 점수 대부분이 이 패턴에서 나옵니다. 실제 금융 데이터로 그대로 옮겨지지 않습니다. 메타모델과 임계값을 같은 val에서 정했고, 시간 분할 test 구간은 사기 비율(0.44%)이 다른 구간보다 높습니다.',
      hindsight: '이 사례는 2026년 12월 재점검과 재학습(v3)에서 정리한 내용입니다.',
      evidence: [
        { label: '재검증 결과 (README)', url: 'https://github.com/wol20670/Fintech-FDS-Agent#-재검증-v3--시간-분할누수-제거' },
        { label: 'ml/train.py', url: B + 'ml/train.py' },
        { label: 'MODEL_CARD', url: B + 'ml/MODEL_CARD.md' },
        { label: '옛 메타모델 학습 코드 (L613)', url: OLD + 'better_agent_v2.ipynb?plain=1#L613' },
        { label: 'PR #1', url: 'https://github.com/wol20670/Fintech-FDS-Agent/pull/1' },
      ],
    },
    {
      id: 'skew',
      title: '학습과 서빙의 피처를 하나로 합치기',
      problem:
        '서빙에서 거래 후 잔액을 요청 값(old − amount)으로 다시 계산해서, 중요도 1·3위 피처가 서빙에서는 사실상 상수였습니다. 시간 값은 1로 고정되고, 일부 피처는 노트북과 정의가 달랐습니다. test 지표가 API 동작을 대변하지 않았습니다.',
      constraints: '거래 후 잔액은 거래가 끝나야 알 수 있는 값이라 심사 시점에 쓸 수 없습니다.',
      decision:
        '학습도 심사 시점에 알 수 있는 값(거래 유형, 금액, 거래 전 잔액, 시각)만 쓰도록 피처를 다시 정의하고(16개 → 8개), 계산을 features.py 하나로 합쳤습니다. 모델이 정상으로 배운 잔액 초과 출금은 규칙으로 차단합니다.',
      implementation:
        '서빙은 전문을 PaySim 원본 열로 옮긴 뒤 학습과 같은 build_features를 부릅니다. 모델 로더는 GitHub Release에서 파일을 받아 manifest의 SHA-256과 대조하고, 다르면 규칙 기반으로 전환합니다.',
      verification:
        '골든 테스트가 같은 입력에서 학습 경로와 API 경로의 피처 벡터, 그리고 API 점수와 학습 경로 점수가 같은지 확인합니다. 변조된 모델 파일을 거부하는 테스트도 있습니다(골든 18개 통과). 지연 시간은 같은 컨테이너 안에서 1,000건을 순차 요청해 쟀습니다(워밍업 50건 제외, 컨테이너 디스크). 모델 심사 구간(processing_time_ms: 피처·추론·SHAP·등급 판단) p95 9.8ms, HTTP 왕복 p95 14.2ms입니다. 대시보드의 API 왕복 시간은 Windows 호스트에서 Docker로 보낸 요청이라 이 수치와 측정 조건이 다릅니다.',
      result: 'test 지표가 API와 같은 피처로 계산되고, 모델 파일이 바뀌면 서빙이 알아챕니다.',
      tradeoffs:
        'hour는 학습에서 step % 24, 서빙에서 서버 시각이라 의미가 정확히 같지 않습니다(XGBoost gain 기여 0.5%). 메타 점수가 약 0.836에서 포화해 ML 모드에서는 CRITICAL(동결)이 나오지 않습니다. 잔액 초과 규칙은 잔액 부족 거절을 사기 차단과 같은 HIGH로 다룹니다.',
      hindsight: '2026년 12월 재점검과 재학습(v3)에서 정리한 내용입니다.',
      evidence: [
        { label: 'features.py', url: B + 'backend/app/services/features.py' },
        { label: '골든 테스트', url: B + 'backend/tests/test_api_golden.py' },
        { label: 'model_loader.py', url: B + 'backend/model_loader.py' },
        { label: 'latency.json', url: B + 'ml/results/latency.json' },
      ],
    },
  ],
  checks: [
    { item: '엔드투엔드 동작', state: 'verified', note: '백엔드 테스트 22개 통과 (골든 18 · 회귀 3 · 이력 조회 1, 릴리스 모델로 Docker에서 실행) · 대시보드 표시 규칙 테스트 47개 통과 (2026-12-20)' },
    { item: '분할·리샘플링 순서', state: 'verified', note: '시간 분할 뒤 train에만 적용, test는 실제 비율 유지' },
    { item: '성능 수치', state: 'verified', note: 'ml/results/metrics.json · MODEL_CARD (시드 3개). PaySim 시뮬레이션 데이터 기준' },
    { item: '학습-서빙 피처 일치', state: 'verified', note: '공용 features.py, 골든 테스트' },
    { item: '모델 파일 무결성', state: 'verified', note: 'manifest SHA-256 대조, 변조 거부 테스트' },
    { item: '응답 지연 시간', state: 'partial', note: '로컬 Docker 1대 · 같은 컨테이너 안 순차 요청 · 네트워크 지연 미포함' },
    { item: '자동 대응', state: 'open', note: '대응은 라벨 반환까지만 하고 계좌 상태를 바꾸지 않음. ML 모드에서 CRITICAL 미발생' },
  ],
  limits: [
    'PaySim 합성 데이터 하나로만 학습해 실데이터 일반화를 알 수 없습니다. 점수 대부분이 시뮬레이터의 전액 이체 패턴에서 나옵니다.',
    '같은 전문 번호로 다시 온 요청을 다시 심사하고 감사 로그를 한 번 더 남깁니다(멱등 처리 없음).',
    '원장과 감사 로그를 따로 기록하고, 기록에 실패해도 심사 결과를 돌려줍니다. 잔액은 계좌 원장이 아니라 요청 전문의 값을 씁니다.',
    'SHAP은 XGBoost 하나만 설명하므로 최종 앙상블 점수의 설명이 아닙니다.',
    '단일 점수로 대응을 정하며, 사람 검토 단계와 이의제기 흐름이 없습니다.',
  ],
  next: [
    '전문 번호 기준 멱등 처리 (같은 전문에는 처음 결과를 돌려줌)',
    '원장·감사 로그를 한 트랜잭션으로 묶고, 기록 실패 시 안전한 쪽으로 응답',
    '잔액을 요청 전문이 아닌 계좌 원장에서 읽기',
    '점수 보정과 등급 구간 재설계, 잔액 부족 거절을 사기 차단과 분리',
    '테스트를 CI에서 릴리스 모델과 함께 실행',
  ],
  links: [{ label: '저장소', url: 'https://github.com/wol20670/Fintech-FDS-Agent' }],
  sources: ['scratchpad/analysis/fds-agent.md', 'FDS@9c1928a', 'FDS@94dbcf9', 'FDS@44a8380'],
}
