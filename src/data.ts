// 모든 수치의 출처는 위키의 bottle-diary.md, csforces.md, other-work.md
// 그 외 활동은 노션 '나는 뭐하는 사람일까'의 기간별 목록에서 가져왔다.

export const links = {
  email: 'bman4@naver.com',
  linkedin: 'https://www.linkedin.com/in/yunsu-park-475a00256/',
  bottle: 'https://bottle-diary.com/',
  appStore: 'https://apps.apple.com/kr/app/%EC%9C%A0%EB%A6%AC%EB%B3%91-%EC%9D%BC%EA%B8%B0/id6790059987',
  playStore: 'https://play.google.com/store/apps/details?id=com.soma_diary.app',
  csforcesRepo: 'https://github.com/Terra0305/Korean-codeforces',
};

export const heroStats = [
  { value: '10,000+', label: '누적 다운로드', note: 'iOS와 Android 합산' },
  { value: '$1,324', label: '11월까지 누적 매출', note: '8월 10일부터, 인앱결제와 광고' },
  { value: '18.57%', label: 'D7–D14 리텐션', note: '개선 전 11.30%, 일별 코호트 평균' },
];

export const revenue = [
  { month: '8월', usd: 19, note: '10일부터' },
  { month: '9월', usd: 83 },
  { month: '10월', usd: 376 },
  { month: '11월', usd: 846 },
];

export const funnel = [
  { label: '설치 후 첫 일기 작성률', before: 18.74, after: 32.22 },
  { label: '설치 후 두 번째 일기 작성률', before: 2.32, after: 5.62 },
  { label: 'D7–D14 리텐션', before: 11.3, after: 18.57 },
  { label: '온보딩 이탈률 (낮을수록 좋음)', before: 40, after: 25 },
];

export interface Case {
  title: string;
  result?: string;
  metric?: string;
  problem: string;
  solution: string;
  image?: { src: string; alt: string; w: number; h: number };
}

export const aiCases: Case[] = [
  {
    title: '한국어 욕설과 외부 연락 유도를 놓치는 필터',
    result: '97.2%',
    metric: '36건 중 35건 정확히 판정',
    problem: '익명으로 공유되는 일기에 광고, 욕설, 연락처가 섞일 수 있는데 OpenAI Moderation은 36건 중 11건만 맞혔습니다.',
    solution: '차단 대상 26건을 포함한 검증셋과 평가 루브릭을 만들어 세 모델을 같은 조건으로 비교하고, 가장 정확한 GPT 5.6 Luna를 골랐습니다.',
  },
  {
    title: '캐묻거나 맞장구만 치는 대화',
    result: '82.2% → 96.05%',
    metric: '답변 좋아요 비율',
    problem: '일기 내용을 모으려고 질문만 하거나, 공감을 요구받으면 공감만 반복해 새 주제로 넘어가지 못했습니다.',
    solution: '응답 유형을 강제하는 안은 대화가 끊긴다고 느끼는 사용자가 있어 버렸습니다. 대신 연속 질문 횟수에 따라 지침을 단계적으로 넣어, 대화가 길어질수록 공감이 섞이게 했습니다.',
  },
  {
    title: '억지스러운 말걸기와 지어낸 기억',
    result: '39.6% → 61.8%',
    metric: '말걸기 응답률, 변경 전후 30일',
    problem: '기억이 좋아하는 것의 단어 목록뿐이라 AI가 추측으로 질문하고 없는 말을 지어냈습니다.',
    solution: '실제 대화 5천 건 이상을 분석해 토픽 체계를 만들고, 토픽별로 경험을 기록하게 했습니다. 3년 분량 테스트 대화에서 평균 F1 0.77로 RAG top-10(0.61)보다 높았습니다.',
    image: { src: './memory-benchmark.png', alt: '토픽 기반, RAG, 대화 기록 방식의 Precision, Recall, F1을 30일부터 1,095일까지 비교한 그래프', w: 1137, h: 758 },
  },
  {
    title: '사람이 다 읽을 수 없는 대화량',
    result: '14.8% → 2.7%',
    metric: '불필요한 질문 위반율',
    problem: '대화가 너무 많아 하나씩 읽고 프롬프트를 고치기 어려웠습니다.',
    solution: '좋아요와 싫어요, 사용자의 다음 반응으로 대화를 분류하고 AI가 개선안을 내면 사람이 평가하는 루프를 만들었습니다. 배포 전에는 페르소나 대화로, 배포 후에는 실제 대화로 확인합니다.',
    image: { src: './prompt-eval-loop.png', alt: '배포 전 Playground 실험과 배포 후 Langfuse 분석이 이어지는 프롬프트 평가 루프', w: 750, h: 440 },
  },
  {
    title: '7초를 넘기는 응답',
    result: '7.03초 → 3.65초',
    metric: '실험 평균 지연',
    problem: '답변 후보를 만든 뒤 고르느라 모델을 두 번 호출했습니다.',
    solution: '생성과 선택을 한 번의 호출로 합쳤습니다. 30문항 비교에서 품질 차이가 크지 않은 것을 확인하고 적용했습니다.',
  },
  {
    title: '매번 새로 만들어지는 캐시',
    result: '90% 절감',
    metric: 'LLM 비용',
    problem: '일본어 프롬프트 일부가 캐싱할 때마다 무작위 특수 문자로 바뀌어 캐시가 재사용되지 않았습니다.',
    solution: '문자가 바뀌는 원인을 찾아 없애고, 사용자가 한 시간대에 몰리는 점을 보고 캐시 유지 시간을 12시간으로 정했습니다.',
  },
  {
    title: 'OpenAI 장애 때마다 멈추는 채팅',
    result: '자동 전환',
    metric: '이후 장애 관련 문의 없음',
    problem: 'API 장애가 나면 서비스 전체의 채팅이 오류를 냈습니다.',
    solution: '5명이 연속으로 오류를 겪으면 10분 동안 Gemini로 넘어가게 설계하고, 전환 상태를 Redis로 공유했습니다.',
  },
];

export const csCases: Case[] = [
  {
    title: '문제 예제를 드래그하면 선택이 풀렸다',
    problem: '매초 갱신되는 타이머가 문제 본문까지 다시 마운트하고 있었습니다.',
    solution: '타이머 상태를 별도 컴포넌트로 옮겨 본문이 다시 그려지지 않게 했습니다.',
  },
  {
    title: '참가자 PC 시계에 따라 대회 상태가 달랐다',
    problem: '화면이 기기 시각으로 대회 시작과 종료를 계산했습니다.',
    solution: '서버가 주는 남은 시간과 상태 값을 화면의 유일한 기준으로 삼았습니다.',
  },
  {
    title: '아무도 제출하지 않으면 스코어보드가 얼지 않았다',
    problem: '점수가 갱신된 참가자가 있을 때만 프리즈 스냅샷을 저장했습니다.',
    solution: '갱신 대상이 없어도 프리즈 시각이 되면 저장하도록 서버 조건을 고치고, 화면은 그 시각에 맞춰 한 번 더 요청하게 했습니다.',
  },
  {
    title: 'HTTPS로 옮긴 뒤 로그인이 실패했다',
    problem: '운영 환경의 쿠키와 CSRF 설정이 HTTPS, 그리고 www 유무가 다른 두 도메인에 맞지 않았습니다.',
    solution: '운영용 쿠키 설정을 로컬과 분리하고 허용 출처를 정리했습니다. 화면에서 CSRF 토큰을 강제로 넣던 코드는 제거했습니다.',
  },
  {
    title: '대회 시간 밖의 제출이 점수에 들어갔다',
    problem: 'Codeforces에서 가져온 제출에 대회 전후의 기록이 섞여 있었습니다.',
    solution: '시작 전과 종료 후 제출을 집계에서 빼고, 늦게 반영되는 제출을 위해 종료 후 5분까지 동기화를 유지했습니다.',
  },
];

export const bottleWork = [
  { title: '팀을 이끌었습니다', body: '3인 팀 IDLE의 팀장으로 1주일마다 개발, 회고, 계획을 돌리고 프로젝트와 일정을 관리했습니다.' },
  { title: 'Flutter로 앱을 만들었습니다', body: '화면 설계와 구현을 맡았습니다. 끊기던 상점 스크롤은 배경을 그리는 방식을 바꿔 paint 명령 기록 시간을 15.759ms에서 0.254ms로 줄였습니다(위젯 벤치마크).' },
  { title: 'AI 문제를 찾아 고쳤습니다', body: '대화 로그를 분석해 문제를 찾고, 해결안과 평가 기준을 세웠습니다.' },
  { title: '수익화와 마케팅을 맡았습니다', body: '광고와 인앱결제 전략을 세웠습니다. 광고 소재를 컨셉별로 시험하고, 탈퇴한 사용자를 인터뷰해 약점으로 나온 UX를 보완했습니다.' },
];

export const bottleResults = [
  { value: '10,000+', label: '누적 다운로드' },
  { value: '4,500+', label: '월간 사용자(MAU)' },
  { value: '500+', label: '일간 사용자(DAU)' },
  { value: '$1,324', label: '11월까지 누적 매출' },
];

export const csWork = [
  { title: '화면 14개 라우트를 혼자 구현했습니다', body: '참가자용 대기실, 문제, 제출 결과, 스코어보드와 관리자용 대회·문제 편집, 프리즈·ELO 설정 화면을 React와 TypeScript로 만들었습니다.' },
  { title: '서버 문제도 함께 고쳤습니다', body: '제출 집계와 프리즈 저장 조건을 수정하고, 허용된 학번만 가입할 수 있게 했습니다.' },
  { title: '배포를 지원했습니다', body: 'Docker, Nginx, HTTPS 설정과 GitHub Actions로 Azure VM에 자동 배포하는 과정에 참여했습니다.' },
  { title: '대회 준비를 자동화했습니다', body: '문제 수집, 번역, 출제와 해설 슬라이드 작성을 돕는 AI 에이전트를 만들었습니다.' },
];

export const csResults = [
  { value: '94%', label: '사전대회 참가자의 ‘매우 만족’ 응답' },
  { value: '2회', label: '교내 대회 운영' },
  { value: '113개', label: '프론트엔드 커밋 119개 중 담당' },
  { value: '공식 채택', label: '조선대학교 알고리즘 대회 플랫폼' },
];

export const activities = [
  { when: '2026년 12월', title: '조선대학교 창업경진대회 최우수상' },
  { when: '2026년 하반기', title: '조선대학교 프로그래밍 경진대회 대상', body: 'ICPC 예선을 겸한 대회에서 2년 연속 대상을 받았습니다.' },
  { when: '2026년 하반기', title: '교내 랄프톤 최우수상', body: '반응형 실습 자료를 만들어 주는 에이전트를 개발했습니다.' },
  { when: '2026년 하반기', title: '창업 해커톤 장려상' },
  { when: '2026년 상반기', title: 'AI·SW마에스트로 17기', body: '유리병 일기 팀의 팀장으로 참여했습니다.' },
  { when: '2026년 상반기', title: 'CES 2026 견학', body: '학교에서 3명을 뽑는 지원 대상으로 선발됐습니다.' },
  { when: '2025년 하반기', title: 'SW중심대학 성과발표회 발표', body: '아이디어톤 참가자를 대표해 발표했습니다.' },
  { when: '2025년 하반기', title: '조선대학교 SW중심대학 아이디어톤 우수상', body: '브라우저에서 Python 실행 흐름을 보여주는 ‘코딩 시각화 웹’으로 참가했습니다.' },
  { when: '2025년 하반기', title: '호남권 SW중심대학 프로그래밍 경진대회 은상' },
  { when: '2025년 하반기', title: '조선대학교 프로그래밍 경진대회 대상', body: 'ICPC 예선을 겸한 교내 대회입니다.' },
  { when: '2025년 하반기', title: '호남권 SW창업 아이디어 공모전 장려상', body: '학교 대표 3팀 중 한 팀으로 ‘코딩 시각화 웹’을 출품했습니다.' },
  { when: '2025년 하반기', title: '조선대학교 코딩클리닉 조교' },
  { when: '2025년 상반기', title: 'ACPC 본선 39등', body: 'AWS가 주최한 알고리즘 대회입니다.' },
  { when: '2025년 상반기', title: '디지털 신기술 아이디어 공모전 장려상', body: '‘코딩 시각화 웹’ 아이디어로 받았습니다.' },
  { when: '2025년', title: '소규모 개발자 팀빌딩 6기', body: '호남ICT이노베이션스퀘어가 주최했고, 처음으로 팀장을 맡아 프로젝트를 완료했습니다.' },
  { when: '2024년 하반기', title: '조선대 온라인 저지 문제 출제' },
  { when: '2023.01–2024.10', title: '공군 데이터센터 운영', body: '군 복무 중 서버를 모니터링하고 WEB/WAS 장애 대응과 서버 배포를 맡았습니다.' },
  { when: '2022년 하반기', title: '조선대 IT페스티벌 아이디어 공모전 금상', body: '폐기종 진단 AI를 제안했습니다.' },
  { when: '2021년 하반기', title: 'ICPC 40등', body: '조선대학교 대표로 대학생 프로그래밍 경진대회에 출전했습니다.' },
  { when: '2021년 하반기', title: '어부바 창업 경진대회 우수상', body: '‘코딩 시각화 웹’ 아이디어로 참가했습니다.' },
];
