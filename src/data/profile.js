// ─────────────────────────────────────────────
// 포트폴리오 내용은 이 파일만 고치면 됩니다.
// TODO 표시가 있는 값은 본인 정보로 바꿔 주세요.
// ─────────────────────────────────────────────

export const profile = {
  name: '오유정',
  nameEn: 'OH YUJEONG',
  role: 'Backend · AI Developer',
  headline: 'LLM을 화면 뒤에서 안전하게 돌아가는 서비스로 만듭니다',
  intro:
    'Django·FastAPI로 API와 데이터 구조를 설계하고, LangChain·LangGraph로 RAG와 에이전트를 붙입니다. ' +
    '데이터 수집부터 검색, 답변 생성, 화면까지 한 사람이 끝까지 만들어 본 경험을 바탕으로, ' +
    '근거가 있는 답변과 예측 가능한 백엔드를 중요하게 생각합니다.',
  status: 'SSAFY 16기 (Python 트랙) 교육 중', // TODO: 필요하면 수정
  links: {
    github: 'https://github.com/wjd9024-png',
    email: 'wjd9024@gmail.com',
    blog: '', // TODO: 기술 블로그가 있으면 입력
  },
  keywords: ['RAG', 'LLM Agent', 'Django', 'FastAPI', 'REST API', 'Vector DB'],
}

export const strengths = [
  {
    title: '근거 있는 AI 답변',
    body: '위키백과 원문을 수집·정제해 ChromaDB에 색인하고, 답변마다 [근거 N] 번호와 출처 URL이 붙도록 RAG 파이프라인을 설계했습니다.',
  },
  {
    title: '역할이 분리된 백엔드',
    body: 'Django는 화면과 인증, FastAPI는 LLM 호출과 키 관리를 맡도록 나눠 API 키가 브라우저에 노출되지 않는 구조를 만들었습니다.',
  },
  {
    title: 'LLM에 맡기지 않을 것을 구분',
    body: '학습 플래너 에이전트에서 일정 계산은 규칙 기반으로, 자연어 해석과 추천만 LLM이 맡도록 나눠 결과를 예측 가능하게 했습니다.',
  },
]

export const skills = [
  { group: 'Backend', items: ['Python', 'Django', 'Django REST Framework', 'FastAPI', 'REST API 설계', 'ERD 설계'] },
  { group: 'AI / LLM', items: ['LangChain', 'LangGraph', 'RAG', 'Prompt Engineering', 'Structured Outputs', 'Guardrail', 'ChromaDB'] },
  { group: 'Data', items: ['Pandas', 'Selenium 크롤링', '정규식 정제', 'Wikipedia API', 'JSON / JSONL'] },
  { group: 'Frontend', items: ['Vue 3', 'JavaScript (DOM, axios)', 'HTML / CSS', 'Bootstrap', 'Streamlit'] },
  { group: 'Collaboration', items: ['Git', 'Feature Branch', 'Merge Request', 'Postman', 'pytest'] },
]

// 대표 프로젝트 (자세히)
export const featured = [
  {
    id: 'astroknow',
    title: 'AstroKnow',
    subtitle: '천문학 RAG 지식 서비스',
    period: '2026.10',
    type: '개인 프로젝트 · SSAFY AI 코어 2회차',
    summary:
      '천문학 개념 160개에 대해 위키백과 원문을 근거로 답하는 RAG 챗봇. 답변의 핵심 주장마다 근거 번호를 달고, 실제로 인용된 문서만 출처로 보여 줍니다.',
    problem:
      'LLM은 그럴듯하지만 근거 없는 설명을 만들기 쉽고, 자동 수집한 위키 문서 중에는 다른 주제를 가리키는 문서가 섞여 있었습니다.',
    approach: [
      '검색어 추출 → 후보 선별 → 본문 수집 → 청킹·색인을 프롬프트 3개로 나눈 수집 파이프라인 설계',
      '메타데이터와 근거 문서를 ChromaDB 컬렉션 2개로 분리하고, 같은 문서를 여러 개념이 써도 덮어쓰지 않는 stable chunk ID 설계',
      'LangGraph retrieve → generate 그래프로 근거 병합 후 답변, 근거 밖 주장은 금지하고 근거가 없으면 불확실성을 안내',
      '검토 전 문서를 review_queue로 분리하고 승인된 자료만 색인하는 --approved-only 모드 제공',
    ],
    result: [
      '160개 개념, 8개 분야의 메타데이터 / 근거 문서 데이터셋 구축',
      'Streamlit UI에서 개념별 채팅, 쉬운 설명, 출처 표시, 색인 상태 확인',
      'pytest로 데이터 분리·설정·유틸 테스트 작성',
    ],
    stack: ['Python', 'LangChain', 'LangGraph', 'ChromaDB', 'Wikipedia API', 'Streamlit', 'pytest'],
    links: { github: 'https://github.com/wjd9024-png/ssafy_ai_website_pjt' },
  },
  {
    id: 'planicorn',
    title: 'PLANICORN',
    subtitle: '학습 계획 플래너 에이전트',
    period: '2026.11',
    type: '개인 프로젝트 · SSAFY AI 코어 3회차 · MVP 완성',
    summary:
      '학습 목표, 평일·주말 공부 가능 시간, 기한을 입력하면 월간 플래너에 날짜·시간대별 학습 계획을 짜 주는 AI 에이전트입니다.',
    problem:
      'LLM에게 일정 계산까지 맡기면 날짜와 시간이 틀리거나 매번 결과가 달라집니다.',
    approach: [
      '일정 배분은 규칙 기반 로직으로, 목표 해석과 학습 자료 추천만 LLM 에이전트가 담당하도록 분리',
      'K-MOOC · Q-Net · NCS 공공 데이터를 에이전트 도구(tool)로 연결해 실제 강좌와 자격 정보를 근거로 추천',
      'agent / API / web 레이어로 폴더를 나눠 에이전트 로직과 서비스 코드를 분리',
    ],
    result: [
      'MVP 완성: 입력 → 계획 생성 → 월간 플래너 표시까지 동작',
      '일정 계산 규칙과 도구 연동을 테스트 코드로 검증',
    ],
    stack: ['Python', 'LLM Agent', 'Tool Calling', 'FastAPI', 'K-MOOC / Q-Net / NCS API', 'pytest'],
    links: { github: 'https://github.com/wjd9024-png?tab=repositories' },
  },
  {
    id: 'book-ai',
    title: 'AI 도서 추천 서비스',
    subtitle: 'Django + FastAPI Proxy 구조',
    period: '2026.11',
    type: 'SSAFY 관통 프로젝트 07',
    summary:
      '사용자의 취향을 바탕으로 도서를 추천하고, 이미지 생성·분석과 TTS까지 제공하는 서비스입니다.',
    problem: 'LLM API 키를 화면 서버에 두면 노출 위험이 있고, 모델 응답 형식이 들쭉날쭉했습니다.',
    approach: [
      'Django는 화면, FastAPI Proxy는 LLM 호출과 키 관리를 맡도록 역할 분리',
      'Structured Outputs로 추천 결과를 고정된 스키마로 받아 화면에 안정적으로 렌더링',
      '입력·출력 Guardrail로 부적절한 요청 차단',
    ],
    result: ['텍스트 추천 + 이미지 생성·분석 + TTS 멀티모달 흐름 구현'],
    stack: ['Django', 'FastAPI', 'Structured Outputs', 'Guardrail', 'TTS'],
    links: { github: 'https://github.com/wjd9024-png?tab=repositories' },
  },
  {
    id: 'toss-comments',
    title: '증권 커뮤니티 댓글 분석',
    subtitle: '크롤링 → 정제 → LLM 증강 파이프라인',
    period: '2026.10',
    type: 'SSAFY 관통 프로젝트 05',
    summary: '회사명을 입력하면 증권 커뮤니티 댓글을 수집·정제하고 LLM으로 분석 결과를 보강해 보여 주는 서비스입니다.',
    problem: '크롤링한 댓글에는 광고·욕설·중복과 극단값이 많아 그대로 분석하면 결과가 왜곡됩니다.',
    approach: [
      'Selenium으로 동적 페이지 댓글 수집',
      '정규식으로 부적절한 댓글 제거, IQR 기반 이상치 처리로 통계 왜곡 완화',
      '정제된 데이터를 LLM으로 요약·증강해 Django 화면에 표시',
    ],
    result: ['수집부터 정제, LLM 분석, 웹 화면까지 이어지는 데이터 파이프라인 구현'],
    stack: ['Selenium', 'Pandas', '정규식', 'LLM', 'Django'],
    links: { github: 'https://github.com/wjd9024-png?tab=repositories' },
  },
]

// 협업·설계 경험 (간단히)
export const others = [
  {
    title: 'Book Threads',
    desc: '도서 커뮤니티 2인 협업. 도서·스레드 CRUD, 좋아요, 댓글, 팔로우, AI 작가 정보·표지 생성. feature 브랜치와 Merge Request로 협업했습니다.',
    stack: ['Django', 'Git Flow', 'Merge Request'],
    tag: '관통 06',
  },
  {
    title: '도서 커뮤니티 DB · REST API',
    desc: '도서·스레드·댓글·카테고리 ERD를 설계하고 API 명세를 작성한 뒤 DRF로 검색 기능까지 구현, Postman으로 검증했습니다.',
    stack: ['DRF', 'ERD', 'Postman'],
    tag: '관통 08',
  },
  {
    title: 'Django 비동기 처리',
    desc: '팔로우·좋아요·댓글·필터링을 새로고침 없이 처리. axios + JsonResponse, CSRF 처리, textContent로 XSS 방지.',
    stack: ['axios', 'JsonResponse', 'CSRF'],
    tag: '관통 10',
  },
]

// 학습 흐름 (SSAFY 관통 프로젝트)
export const timeline = [
  { no: '01', date: '07.29', title: 'JSON 도서 데이터 분석', stack: 'Python, json, pathlib' },
  { no: '02', date: '09.04', title: '알라딘 API 도서 검색 + gTTS 음성 변환', stack: 'requests, dotenv, gTTS' },
  { no: '03', date: '10.15', title: '반응형 도서 서비스 메인 화면', stack: 'HTML/CSS, Bootstrap Grid, Flexbox' },
  { no: '04', date: '10.29', title: 'Django 회원가입·로그인 + 도서 관리', stack: 'Django, Auth' },
  { no: '05', date: '10.30', title: '증권 커뮤니티 댓글 크롤링 + LLM 분석', stack: 'Selenium, Pandas, LLM, Django' },
  { no: '06', date: '11.05', title: 'Book Threads 도서 커뮤니티 (2인 협업)', stack: 'Django, Merge Request' },
  { no: '07', date: '11.06', title: 'AI 도서 추천 (Django + FastAPI Proxy)', stack: 'FastAPI, Structured Outputs' },
  { no: '08', date: '11.13', title: 'DB 설계 + REST API', stack: 'DRF, Postman' },
  { no: '09', date: '11.26', title: 'DOM 조작 도서 목록·검색·폼 검증', stack: 'Vanilla JS, Bootstrap' },
  { no: '10', date: '11.27', title: 'Django 비동기 처리', stack: 'axios, CSRF, XSS 방지' },
]

export const education = [
  {
    title: '삼성 청년 SW·AI 아카데미 (SSAFY) 16기',
    period: '2026.07 ~ 진행 중', // TODO: 정확한 기간
    desc: 'Python 트랙. 매주 관통 프로젝트로 Python → API → 웹 → Django → LLM → REST API → 비동기 → RAG·에이전트까지 단계적으로 학습',
  },
  // TODO: 학교·전공, 자격증 등을 추가하세요
]

// ─────────────────────────────────────────────
// 별자리 지도: 프로젝트 하나가 별 하나
//  x, y: 지도 안 위치(%) · mag: 1(대표작) / 2(협업·서비스) / 3(학습)
//  ref: featured의 id (자세히 보기 연결), 없으면 desc만 보여 줌
// ─────────────────────────────────────────────
export const starMap = {
  stars: [
    { id: 'basics', name: '관통 01–04', sub: 'Python · 웹 기초', x: 14, y: 70, mag: 3,
      desc: 'JSON 데이터 분석, 외부 API + TTS, 반응형 웹, Django 인증까지 기초를 다진 시기예요.' },
    { id: 'toss-comments', name: '댓글 분석', sub: '크롤링 + LLM', x: 30, y: 42, mag: 2, ref: 'toss-comments' },
    { id: 'astroknow', name: 'AstroKnow', sub: 'RAG · 1등성', x: 47, y: 58, mag: 1, ref: 'astroknow' },
    { id: 'book-threads', name: 'Book Threads', sub: '2인 협업', x: 58, y: 84, mag: 2,
      desc: '도서 커뮤니티 2인 협업. CRUD, 좋아요·댓글·팔로우, AI 작가 정보·표지 생성. feature 브랜치와 Merge Request로 협업했어요.' },
    { id: 'book-ai', name: 'AI 도서 추천', sub: 'Django + FastAPI', x: 57, y: 24, mag: 2, ref: 'book-ai' },
    { id: 'planicorn', name: 'PLANICORN', sub: 'Agent · 1등성', x: 80, y: 52, mag: 1, ref: 'planicorn' },
    { id: 'rest', name: 'REST · 비동기', sub: 'DRF · axios', x: 88, y: 82, mag: 3,
      desc: 'ERD 설계와 API 명세, DRF 검색 기능, axios 비동기 처리(CSRF, XSS 방지)까지 서비스의 뼈대를 익혔어요.' },
  ],
  links: [
    ['basics', 'toss-comments'], ['toss-comments', 'astroknow'], ['astroknow', 'book-ai'],
    ['astroknow', 'book-threads'], ['book-ai', 'planicorn'], ['planicorn', 'rest'],
  ],
}

// 성장 궤도 (바깥 궤도 위 점들, angle: 0=오른쪽, 시계 방향 각도)
export const orbit = [
  { when: '7월 · Python', what: 'JSON 데이터 분석', angle: 172 },
  { when: '9–10월 · 웹', what: 'API, 반응형, Django', angle: 235 },
  { when: '10월 · 데이터+LLM', what: '크롤링, AstroKnow', angle: 115 },
  { when: '11월 · 서비스', what: 'FastAPI, REST, 협업', angle: 300 },
  { when: '11월 · 에이전트', what: 'PLANICORN MVP', angle: 62 },
  { when: '12월 · 다음 궤도', what: '최종 프로젝트', angle: 8 },
]
