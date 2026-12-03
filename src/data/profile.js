// ─────────────────────────────────────────────
// 포트폴리오 내용은 이 파일만 고치면 됩니다.
// 이미지는 public/images/ 아래에 넣고 '/images/...' 경로로 적어 주세요.
// ─────────────────────────────────────────────

export const profile = {
  name: '오유정',
  nameEn: 'OH YUJEONG',
  role: 'Backend · AI Developer',
  headline: '데이터를 모으고, 근거를 찾아, 답이 되는 서비스로 만듭니다',
  intro:
    '수학과 정보통계학을 전공하며 기른 분석적 사고를 바탕으로, SSAFY에서 백엔드와 AI 서비스 개발 역량을 키우고 있습니다. ' +
    'Django와 FastAPI로 웹 서비스를 만들고, 외부 API 연동과 데이터 처리, LLM 기반 기능을 개발해 왔습니다. ' +
    '특히 RAG 기반 천문학 지식 서비스 AstroKnow와 공공 학습 데이터를 연동한 AI 학습계획 에이전트 PLANICORN을 혼자 설계부터 배포까지 만들며, ' +
    '데이터 수집부터 AI 기능 구현, 서비스 연결까지의 전 과정을 경험했습니다.',
  status: 'SSAFY 16기 (Python 트랙) 교육 중',
  links: {
    github: 'https://github.com/wjd9024-png',
    gitlab: 'https://lab.ssafy.com/wjd9024',
    email: 'wjd9024@gmail.com',
    blog: '',
  },
}

export const facts = [
  { label: '이름', value: '오유정' },
  { label: '교육', value: 'SSAFY 16기 (Python 트랙)' },
  { label: '전공', value: '수학과 · 정보통계학과 복수전공' },
  { label: '관심 직무', value: 'Backend Developer · AI Engineering' },
  { label: '주 언어', value: 'Python · JavaScript' },
]

export const strengths = [
  {
    title: '근거 있는 AI 답변',
    body: '위키백과 원문을 수집·검토해 ChromaDB에 색인하고, 답변의 핵심 주장마다 [근거 N] 번호와 출처를 붙이는 RAG 파이프라인을 만들었습니다.',
  },
  {
    title: 'LLM에 맡길 일과 코드로 풀 일을 구분',
    body: 'PLANICORN에서 날짜·시간 계산은 규칙 기반 코드로, 자연어 요청 분석만 LLM에 맡겨 결과를 예측 가능하게 만들었습니다.',
  },
  {
    title: '역할이 분리된 백엔드',
    body: 'Django는 화면과 인증, FastAPI는 LLM 호출과 키 관리를 맡도록 나눠 API 키가 브라우저에 노출되지 않는 구조를 만들었습니다.',
  },
]

export const experiences = [
  { title: '다문화가정 아동 학습 지원', desc: '수학 및 전 과목 학습을 도우며 맡은 학생의 성적이 20점에서 90점으로 오르는 과정을 함께했습니다.' },
  { title: '봉사 동아리 부회장', desc: '동아리 운영과 봉사 활동 기획을 맡았습니다.' },
  { title: '독일 유학', desc: '낯선 환경에서 혼자 생활하며 독립성과 영어 의사소통 능력을 길렀습니다.' },
  { title: 'KIC AI Agent Competition (2026.11)', desc: '팀 아이디어 발굴과 검토에 참여했습니다. 투자 노출 관리, 지역 콘셉트 등 여러 MVP 아이디어를 논의했습니다.' },
]

export const certifications = [{ title: '정보처리기사', status: '필기 합격' }]

// 기술 스택 (근거가 되는 프로젝트를 함께 적었습니다)
export const skills = [
  { group: 'Language', items: ['Python', 'JavaScript'], proof: '모든 프로젝트' },
  { group: 'Backend', items: ['Django / DRF', 'FastAPI', 'REST API 설계', 'Pydantic', '인증'], proof: 'PLANICORN, AI 도서 추천, Book Threads' },
  { group: 'AI / LLM', items: ['RAG', 'LangChain', 'LangGraph', 'LLM API', 'Tool Calling', 'Prompt Engineering', 'Structured Outputs', 'Guardrail'], proof: 'AstroKnow, PLANICORN, AI 도서 추천' },
  { group: 'Data', items: ['ChromaDB', 'SQLite', 'Pandas', 'Selenium', '정규표현식', 'IQR 통계', 'JSON / XML', '공공 API 연동'], proof: 'AstroKnow, PLANICORN, 댓글 분석' },
  { group: 'Frontend', items: ['Vue 3', 'JavaScript DOM', 'Axios', 'HTML / CSS', 'Bootstrap', 'Streamlit'], proof: '이 포트폴리오, PLANICORN, AstroKnow' },
  { group: 'Tools', items: ['Git / GitHub', 'GitLab', 'VS Code', 'Postman', 'pytest', 'Render 배포'], proof: 'PLANICORN 배포, 관통 프로젝트' },
  { group: 'Algorithm', items: ['BFS', 'DFS', '백트래킹', '다익스트라', 'DP'], proof: '알고리즘 문제 학습' },
]

// ─────────────────────────────────────────────
// 프로젝트
//  troubleshooting: 문제 → 원인 → 해결 → 결과
//  gallery: 이미지 (src, caption)
// ─────────────────────────────────────────────
export const projects = [
  {
    id: 'planicorn',
    title: 'PLANICORN',
    subtitle: 'AI 학습계획 플래너 에이전트',
    period: '2026.11',
    type: '개인 프로젝트 · SSAFY AI 코어 3회차',
    status: 'MVP 완성 · Render 배포',
    featured: true,
    cover: '/images/planicorn/cover.jpg',
    summary:
      '여러 학습 목표와 평일·주말 공부 가능 시간을 입력하면 월간 달력에 날짜별·시간대별 학습 계획을 짜 주는 Agent 서비스. K-MOOC·Q-Net·NCS 공공 API를 Tool로 조회해 참고 강좌, 추천 자격증, 직무 정보를 함께 보여 줍니다.',
    role: '1인 개발 (기획 · 설계 · Agent · 백엔드 · 프론트엔드 · 테스트 · 배포)',
    stack: ['Python', 'LangGraph', 'FastAPI', 'Pydantic', 'Gemini 2.5 Flash', 'SQLite', 'Vanilla JS', 'Render'],
    did: [
      '요구사항 정의서(F3001~F3019)와 설계 문서를 작성하고 필수 기능 19개를 모두 구현',
      'K-MOOC(강좌 8,930건)·Q-Net·NCS 공공 API 3종을 Tool로 만들고, 실패해도 예외 대신 {ok:false} 응답을 주는 공통 규칙 적용',
      'LangGraph로 analyze → search → replan → respond 흐름의 Agent 그래프 설계',
      '여러 목표가 하루 공부 시간을 1시간 칸 단위로 나눠 쓰는 규칙 기반 스케줄러(우선순위·기한 역산) 구현',
      '실행 이벤트를 구독해 세션별로 저장하는 로깅 Agent와 로그 조회·삭제 API 구현',
      'FastAPI로 대화·계획·플래너·로그 API 10개, Vanilla JS로 계획 만들기·내 플래너 화면 구현',
      '테스트 스크립트 10개 작성·통과 후 Render에 배포',
    ],
    troubleshooting: [
      {
        title: 'LLM이 날짜와 시간을 자주 틀리게 계산함',
        problem: '요일별 공부 시간 합산, 여러 목표의 시간 나누기, 기한 계산을 LLM에게 맡기면 결과가 틀리거나 요청할 때마다 달라졌습니다.',
        cause: 'LLM은 문장 생성에는 강하지만, 날짜를 하루씩 세고 시간을 더하는 정확한 계산에는 약합니다.',
        solution: '일정 배정은 schedule.py의 규칙 코드가 계산하도록 분리하고, LLM은 자유 입력 문장에서 의도와 조건을 뽑는 데만 썼습니다. 입력 양식으로 요청하면 LLM을 한 번도 부르지 않습니다.',
        result: '같은 입력이면 항상 같은 계획이 나오고, 스케줄 계산은 LLM 없이 테스트로 검증할 수 있게 됐습니다.',
      },
      {
        title: '조건에 맞는 강좌가 0개일 때 답이 막힘',
        problem: '"정보기술 40시간"처럼 강좌명에 그대로 들어가지 않는 주제는 검색 결과가 없어 추천을 못 했습니다.',
        cause: 'K-MOOC 강좌명은 사용자가 쓰는 단어와 다른 경우가 많습니다.',
        solution: 'NCS 직무 분류를 조회해 세분류 → 소분류 → 중분류 이름으로 검색어를 넓히는 재계획 노드를 만들었습니다. 상한은 3회로 두고, 이미 받은 Tool 결과는 캐시해서 다시 부르지 않습니다.',
        result: '검색어를 바꿔 다시 찾고, 상한에 닿으면 시도한 검색어를 알려 주며 조건 조정을 되묻도록 동작합니다.',
      },
      {
        title: '공공 API에 필요한 정보와 검색 기능이 없음',
        problem: 'K-MOOC 응답에는 강좌별 필요 학습시간이 없고, K-MOOC·Q-Net에는 키워드 검색 파라미터도 없었습니다. NCS007 API는 파라미터 오류로 호출이 실패했습니다.',
        cause: 'API가 제공하는 필드와 기능이 기획 단계의 가정과 달랐습니다.',
        solution: '필요 시간은 지어내지 않고 사용자에게 받고, 모르면 "기간 미정"으로 표시했습니다. 전체 목록(8,930건)을 서버 시작 시 미리 받아 하루 캐시한 뒤 서버에서 거르고, NCS는 NCS004 분류 API로 대체했습니다.',
        result: '확인할 수 없는 값을 만들어 내지 않으면서도 첫 검색이 느려지지 않게 했습니다.',
      },
      {
        title: '로깅이 실패하면 대화까지 멈출 위험',
        problem: '실행 과정을 모두 기록하려다 보니, 로그 저장에서 오류가 나면 사용자 응답도 실패할 수 있었습니다.',
        cause: '메인 Agent 코드와 로그 저장 코드가 직접 연결되어 있으면 한쪽 오류가 다른 쪽으로 번집니다.',
        solution: '이벤트 발행(emit)과 구독(로깅 Agent)을 분리하고, 구독자에서 난 예외는 emit이 삼키도록 했습니다. 노드 코드는 traced() 래퍼만 쓰고 로깅을 직접 알지 못합니다.',
        result: '로깅을 일부러 고장 낸 테스트에서도 대화는 정상 응답했습니다.',
      },
    ],
    gallery: [
      { src: '/images/planicorn/plan-create.jpg', caption: '계획 만들기: 목표 2개를 넣으면 기한 부족 경고, 1시간 칸 월간 달력, 참고 강좌가 함께 나옵니다' },
      { src: '/images/planicorn/replan-trace.jpg', caption: '실행 과정: 강좌 검색 실패 후 재계획 1~3회와 단계별 소요 시간 표시' },
      { src: '/images/planicorn/my-planner.jpg', caption: '내 플래너: 저장한 계획 전체를 한 장의 월간 플래너로 합쳐 보기' },
      { src: '/images/planicorn/architecture.svg', caption: '서비스 구조: LangGraph Agent, 규칙 스케줄러, 공공 API Tool, 로깅 Agent' },
      { src: '/images/planicorn/swagger.jpg', caption: 'FastAPI 문서: 대화·계획·플래너·로그 API (로그는 수정 API 없음)' },
    ],
    links: [
      { label: 'GitHub', url: 'https://github.com/wjd9024-png/AI_core_project' },
      { label: '시연 사이트', url: 'https://planicorn.onrender.com/' },
    ],
  },
  {
    id: 'astroknow',
    title: 'AstroKnow',
    subtitle: '천문학 RAG 지식 서비스',
    period: '2026.10',
    type: '개인 프로젝트 · SSAFY AI 코어 2회차',
    status: '구현 완료',
    featured: true,
    cover: '/images/astroknow/cover.jpg',
    summary:
      '천문학 개념 160개에 대해 한국어 위키백과 원문을 근거로 답하는 RAG 챗봇. 답변의 핵심 주장마다 [근거 N] 번호를 달고, 실제로 인용된 문서만 출처로 보여 줍니다.',
    role: '1인 개발 (기획 · 데이터 수집/전처리 · RAG 파이프라인 · 프롬프트 · UI · 테스트 · 문서화)',
    stack: ['Python', 'LangChain', 'LangGraph', 'ChromaDB', 'Wikipedia API', 'Streamlit', 'pytest'],
    did: [
      '8개 분야 천문학 개념 160개를 정의하고 Wikipedia API로 원문 수집',
      '검색어 추출 → 후보 선별 → 답변 생성의 프롬프트 3개 설계',
      '메타데이터와 근거 문서를 분리하고 ChromaDB 컬렉션 2개로 색인 (CHUNK 1000 / OVERLAP 200 / TOP_K 6)',
      'LangGraph retrieve → generate 그래프로 근거 병합 후 답변 생성',
      'Streamlit으로 개념별 채팅, 쉬운 설명, 출처 표시, 검색·색인 상태 화면 구현',
      'pytest로 데이터 분리·설정·유틸 테스트 작성, 설계 문서와 요구사항 매트릭스 작성',
    ],
    troubleshooting: [
      {
        title: '자동 수집한 위키 문서에 엉뚱한 주제가 섞임',
        problem: '160개 개념을 자동으로 수집했더니, 개념과 다른 주제를 가리키는 문서가 일부 섞여 있었습니다.',
        cause: '사용자가 정한 개념명과 실제로 검색된 위키 문서명이 다를 수 있는데, 이를 구분하지 않고 저장하고 있었습니다.',
        solution: '개념명(name)과 실제 문서명(source_title)을 분리하고, 원본은 보존한 채 메타데이터·근거 문서를 나눠 저장했습니다. 자동 연결된 문서는 검토 큐(review_queue)로 보내고, 승인된 문서만 색인하는 --approved-only 모드를 만들었습니다.',
        result: '검토 전 시연용 데이터와 검증된 운영용 데이터를 구분해 색인할 수 있게 됐습니다.',
      },
      {
        title: 'API 키가 맞는데 401 invalid_api_key 오류',
        problem: 'SSAFY GMS 키를 넣었는데도 채팅과 임베딩 호출이 401 오류로 실패했습니다.',
        cause: 'GMS 키를 GMS 프록시가 아닌 OpenAI 공식 서버로 보내고 있었습니다.',
        solution: 'LLM과 임베딩 클라이언트 모두에 OPENAI_BASE_URL을 명시적으로 넘기도록 고치고, 채팅과 임베딩을 따로 확인하는 check_gms.py를 만들었습니다.',
        result: '연결 문제를 채팅/임베딩 단계별로 나눠 진단할 수 있게 됐고, 오류는 화면과 서버 로그에 표시되도록 했습니다.',
      },
      {
        title: '같은 위키 문서를 여러 개념이 쓰면 청크가 덮어써짐',
        problem: '여러 개념이 같은 위키 문서를 근거로 쓰는 경우, 나중에 색인한 청크가 앞의 청크를 덮어썼습니다.',
        cause: '청크 ID가 문서 기준으로만 만들어져 개념이 달라도 같은 ID가 생겼습니다.',
        solution: '청크 ID를 item_id:doc_id:순번:sha1 형태로 바꿔 개념마다 고유하게 만들고, 검색 시 item_id 필터와 중복 청크 제거를 넣었습니다.',
        result: '같은 문서를 공유해도 개념별 근거가 사라지지 않습니다.',
      },
      {
        title: 'LLM이 근거 없는 설명을 그럴듯하게 만듦',
        problem: '검색된 문서와 상관없는 내용을 답변에 섞거나, 없는 근거 번호를 만들어 내는 경우가 있었습니다.',
        cause: '생성 프롬프트에 근거 사용 규칙이 충분히 강하지 않았습니다.',
        solution: '생성 프롬프트에 근거 밖 주장 금지, 핵심 주장마다 근거 번호 삽입, 근거가 없으면 불확실하다고 안내하도록 규칙을 넣고, 답변에 실제로 인용된 번호만 출처 목록에 보여 주도록 했습니다.',
        result: '사용자가 답변의 근거 문서를 직접 확인할 수 있습니다. 의미적 정합성까지 자동 증명하지는 못해 수동 평가가 필요하다는 한계도 문서에 남겼습니다.',
      },
    ],
    gallery: [
      { src: '/images/astroknow/architecture.svg', caption: 'RAG 파이프라인: 수집 → 검토 → ChromaDB 색인 → LangGraph retrieve/generate → Streamlit' },
      { src: '/images/astroknow/cover.jpg', caption: 'Streamlit 화면 상단에 쓴 안드로메다 은하(M31) 이미지' },
    ],
    links: [{ label: 'GitHub', url: 'https://github.com/wjd9024-png/ssafy_ai_website_pjt' }],
  },
  {
    id: 'book-ai',
    title: 'AI 도서 추천 서비스',
    subtitle: 'Django + FastAPI Proxy 구조',
    period: '2026.11',
    type: 'SSAFY 관통 프로젝트 07',
    status: '구현 완료',
    featured: true,
    cover: '/images/book-ai/architecture.svg',
    summary: '사용자 취향을 바탕으로 도서를 추천하고, 이미지 생성·분석과 TTS까지 제공하는 서비스입니다.',
    role: '관통 프로젝트 구현 (Django 화면 · FastAPI Proxy · AI 기능 연결)',
    stack: ['Django', 'FastAPI', 'LLM API', 'Structured Outputs', 'Guardrail', 'TTS'],
    did: [
      'Django 웹 서비스와 FastAPI AI 서버 간 요청 전달 구조 구현',
      'LLM API 키를 FastAPI 서버에서만 관리하도록 분리',
      'Structured Outputs로 추천 결과를 정해진 형식으로 받아 화면에 표시',
      '입력·출력 Guardrail 적용',
      '이미지 생성·분석, TTS 등 멀티모달 기능 연결',
    ],
    troubleshooting: [
      {
        title: 'API 키 노출 위험',
        problem: 'LLM API 키를 화면 서버에 두면 노출될 위험이 있었습니다.',
        cause: '화면 렌더링과 외부 AI 호출이 한 서버에 섞여 있었습니다.',
        solution: 'Django는 화면과 인증, FastAPI Proxy는 LLM 호출과 키 관리를 맡도록 역할을 나눴습니다.',
        result: '키는 FastAPI 서버 환경변수에만 있고 브라우저와 Django 화면에는 드러나지 않습니다.',
      },
      {
        title: '모델 응답 형식이 매번 달라 화면이 깨짐',
        problem: '추천 결과를 자유 문장으로 받으면 제목·저자·이유 위치가 매번 달라 화면에 안정적으로 그리기 어려웠습니다.',
        cause: '자유 형식 응답은 파싱 규칙을 정하기 어렵습니다.',
        solution: 'Structured Outputs로 응답 스키마를 고정했습니다.',
        result: '추천 카드가 항상 같은 형태로 렌더링됩니다.',
      },
    ],
    gallery: [{ src: '/images/book-ai/architecture.svg', caption: '서비스 구조: Django(화면·인증) → FastAPI Proxy(키 관리·Guardrail) → LLM·이미지·TTS' }],
    links: [{ label: 'SSAFY GitLab', url: 'https://lab.ssafy.com/wjd9024' }],
  },
  {
    id: 'comments',
    title: '증권 커뮤니티 댓글 분석',
    subtitle: '수집 → 정제 → 통계 → LLM 분석',
    period: '2026.10',
    type: 'SSAFY 관통 프로젝트 05',
    status: '구현 완료',
    featured: false,
    cover: '/images/comments/pipeline.svg',
    summary: '회사명을 입력하면 증권 커뮤니티 댓글을 수집·정제하고 통계와 LLM 분석 결과를 보여 주는 데이터 서비스입니다.',
    role: '관통 프로젝트 구현 (데이터 수집 · 정제 · 분석 · 화면)',
    stack: ['Selenium', 'Pandas', '정규표현식', 'LLM API', 'Django'],
    did: [
      'Selenium으로 동적 페이지의 댓글 수집',
      '정규표현식으로 광고·욕설 등 부적절한 댓글 제거',
      'Pandas와 IQR로 이상치를 처리해 통계 왜곡 완화',
      '정제된 데이터를 LLM으로 요약·증강해 Django 화면에 표시',
    ],
    troubleshooting: [
      {
        title: '원본 댓글이 지저분해 분석 결과가 왜곡됨',
        problem: '수집한 댓글에 광고, 욕설, 중복, 극단값이 많아 그대로 통계를 내면 결과가 한쪽으로 쏠렸습니다.',
        cause: '커뮤니티 댓글은 정제되지 않은 데이터입니다.',
        solution: '정규표현식 규칙으로 부적절한 댓글을 걸러 내고, IQR 기준으로 이상치를 처리한 뒤 LLM에 넘겼습니다.',
        result: '정제된 데이터만 분석과 LLM 요약에 쓰이도록 파이프라인을 구성했습니다.',
      },
    ],
    gallery: [{ src: '/images/comments/pipeline.svg', caption: '데이터 파이프라인' }],
    links: [{ label: 'SSAFY GitLab', url: 'https://lab.ssafy.com/wjd9024' }],
  },
  {
    id: 'book-threads',
    title: 'Book Threads',
    subtitle: '도서 커뮤니티 · 2인 협업',
    period: '2026.11',
    type: 'SSAFY 관통 프로젝트 06',
    status: '구현 완료',
    featured: false,
    cover: '/images/book-threads/features.svg',
    summary: '도서별로 독서 스레드를 쓰고 좋아요·댓글·팔로우로 소통하는 도서 커뮤니티. AI로 작가 정보와 도서 표지를 생성합니다.',
    role: '2인 협업 (기능을 나눠 개발하고 Merge Request로 병합)',
    stack: ['Django', 'Git / GitLab', 'LLM API'],
    did: [
      '도서·스레드 CRUD 기능',
      '좋아요·댓글·팔로우 등 사용자 상호작용 기능',
      'AI 기반 작가 정보와 도서 표지 생성 기능',
      'feature 브랜치로 기능별 개발 후 Merge Request로 리뷰·병합',
    ],
    troubleshooting: [
      {
        title: '두 사람이 같은 코드를 동시에 고치며 충돌',
        problem: '같은 앱과 파일을 동시에 수정하면 충돌이 생기고 서로의 변경이 덮어써질 위험이 있었습니다.',
        cause: '하나의 브랜치에서 함께 작업하고 있었습니다.',
        solution: '기능 단위로 feature 브랜치를 나누고, Merge Request로 서로 코드를 확인한 뒤 병합했습니다.',
        result: '기능별로 변경 이력이 남고 병합 전에 충돌을 미리 해결할 수 있었습니다.',
      },
    ],
    gallery: [{ src: '/images/book-threads/features.svg', caption: '기능 구조' }],
    links: [{ label: 'SSAFY GitLab', url: 'https://lab.ssafy.com/wjd9024' }],
  },
]

// ─────────────────────────────────────────────
// 홈 화면 별자리 지도: 프로젝트 하나가 별 하나
//  x, y: 지도 안 위치(%) · mag: 1(대표작) / 2(협업·서비스) / 3(학습)
// ─────────────────────────────────────────────
export const starMap = {
  stars: [
    { id: 'basics', name: '관통 01–04', sub: 'Python · 웹 기초', x: 14, y: 70, mag: 3,
      desc: 'JSON 데이터 분석, 알라딘 API + TTS, 반응형 웹, Django 인증까지 기초를 다진 시기예요.', to: '/journey' },
    { id: 'comments', name: '댓글 분석', sub: '수집 + LLM', x: 30, y: 42, mag: 2 },
    { id: 'astroknow', name: 'AstroKnow', sub: 'RAG · 1등성', x: 47, y: 58, mag: 1 },
    { id: 'book-threads', name: 'Book Threads', sub: '2인 협업', x: 58, y: 84, mag: 2 },
    { id: 'book-ai', name: 'AI 도서 추천', sub: 'Django + FastAPI', x: 57, y: 24, mag: 2 },
    { id: 'planicorn', name: 'PLANICORN', sub: 'Agent · 1등성', x: 80, y: 52, mag: 1 },
    { id: 'rest', name: 'REST · 비동기', sub: 'DRF · Axios', x: 88, y: 82, mag: 3,
      desc: 'ERD 설계와 API 명세, DRF 검색 기능, Axios 비동기 처리(CSRF, XSS 방지)까지 서비스의 뼈대를 익혔어요.', to: '/journey' },
  ],
  links: [
    ['basics', 'comments'], ['comments', 'astroknow'], ['astroknow', 'book-ai'],
    ['astroknow', 'book-threads'], ['book-ai', 'planicorn'], ['planicorn', 'rest'],
  ],
}

// ─────────────────────────────────────────────
// 성장 궤도
// ─────────────────────────────────────────────
export const orbit = [
  { when: '7월 · Python', what: 'SSAFY 입과, 데이터 다루기', angle: 172 },
  { when: '9–10월 · 웹', what: 'API 연동, 반응형, Django', angle: 235 },
  { when: '10월 · 데이터+LLM', what: '댓글 분석, AstroKnow', angle: 115 },
  { when: '11월 · 서비스', what: 'FastAPI, REST, 협업', angle: 300 },
  { when: '11월 · 에이전트', what: 'PLANICORN 배포', angle: 62 },
  { when: '12월 · Vue', what: '이 포트폴리오', angle: 8 },
]

export const journey = [
  {
    phase: '2026.07',
    title: 'SSAFY 16기 입과 · Python 기초',
    items: [
      { no: '관통 01', date: '07.29', title: 'JSON 도서 데이터 분석', stack: 'Python, json, pathlib', desc: 'JSON 도서 데이터를 읽어 구조를 분석하고 필요한 정보를 추출, 파일 경로 처리' },
    ],
  },
  {
    phase: '2026.09 – 10',
    title: '외부 API와 웹 기초',
    items: [
      { no: '관통 02', date: '09.04', title: '알라딘 API 검색 + 음성 변환', stack: 'requests, dotenv, gTTS', desc: '알라딘 Open API 요청, JSON 응답 처리, 파일 저장, 도서 정보를 MP3 음성으로 변환' },
      { no: '관통 03', date: '10.15', title: 'ThRead 반응형 웹', stack: 'HTML, CSS, Bootstrap', desc: 'Bootstrap Grid와 Flexbox로 반응형 메인 화면 구성' },
      { no: '관통 04', date: '10.29', title: 'Django 회원·도서 관리', stack: 'Django, Django Auth', desc: '회원가입·로그인과 인증 기반 도서 관리 기능' },
    ],
  },
  {
    phase: '2026.10',
    title: '데이터와 LLM, 첫 RAG',
    highlight: true,
    items: [
      { no: '관통 05', date: '10.30', title: '증권 커뮤니티 댓글 분석', stack: 'Selenium, 정규식, Pandas, LLM, Django', desc: '댓글 수집, 부적절 댓글 정제, IQR 통계 분석, LLM 분석', project: 'comments' },
      { no: 'AI 코어 2', date: '10월', title: 'AstroKnow 천문학 RAG', stack: 'LangChain, LangGraph, ChromaDB, Streamlit', desc: '데이터 수집부터 RAG 파이프라인, UI까지 혼자 구현', project: 'astroknow' },
    ],
  },
  {
    phase: '2026.11',
    title: '서비스 구조와 협업, 에이전트',
    highlight: true,
    items: [
      { no: '관통 06', date: '11.05', title: 'Book Threads (2인 협업)', stack: 'Django, feature 브랜치 + MR', desc: '도서·스레드 CRUD, 좋아요·댓글·팔로우, AI 작가 정보·표지 생성', project: 'book-threads' },
      { no: '관통 07', date: '11.06', title: 'AI 도서 추천 (Django + FastAPI)', stack: 'FastAPI, Structured Outputs, Guardrail', desc: 'Proxy 연동, 키 관리, 이미지 생성·분석, TTS', project: 'book-ai' },
      { no: '관통 08', date: '11.13', title: 'DB 설계 + REST API', stack: 'DRF, ERD, Postman', desc: '도서·스레드·댓글·카테고리 모델링, REST API, 검색 기능' },
      { no: 'AI 코어 3', date: '11월', title: 'PLANICORN 학습계획 에이전트', stack: 'LangGraph, FastAPI, 공공 API', desc: '필수 기능 19개 구현, 테스트 10개 통과, Render 배포', project: 'planicorn' },
      { no: '관통 09', date: '11.26', title: 'JavaScript DOM', stack: 'Vanilla JS, Bootstrap', desc: '카드 동적 생성, 검색, 폼 검증, 즐겨찾기' },
      { no: '관통 10', date: '11.27', title: 'Axios 비동기 처리', stack: 'Axios, CSRF, XSS 방지', desc: '팔로우·좋아요·댓글 CRUD·필터링을 새로고침 없이, textContent로 XSS 방지' },
    ],
  },
  {
    phase: '2026.11 – 12',
    title: '프론트엔드 확장',
    items: [
      { no: 'Vue', date: '11.25~', title: 'Vue 3 학습 시작', stack: 'Vue 3, SFC', desc: '반응형 데이터와 컴포넌트, Single File Component 구조 학습' },
      { no: '포트폴리오', date: '12월', title: '개인 포트폴리오 사이트', stack: 'Vue 3, Vite, Vue Router, GitHub Actions', desc: '지금 보고 계신 사이트. GitHub Pages로 자동 배포' },
    ],
  },
]

export const algorithms = [
  { topic: 'BFS', learned: '격자 탐색, 방문 처리, 거리·시간 제한', problems: '몬스터 마스터, SWEA 1953 탈주범 검거' },
  { topic: 'DFS', learned: '재귀 탐색, 인접 노드·칸 탐색', problems: '몬스터 마스터, 양봉업자 코코' },
  { topic: '백트래킹', learned: '선택·복구, 충돌 검사, 가지치기', problems: 'N-Queen (N=8 해 92개 확인), 양봉업자 코코' },
  { topic: '다익스트라', learned: '가중치 그래프 최단 경로', problems: '산악구조' },
  { topic: 'DP', learned: '작은 문제의 결과를 활용', problems: '화분' },
]
