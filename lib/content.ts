export type ProductCategory = "all" | "knowledge" | "automation" | "analytics";

export const products = [
  {
    slug: "chat",
    name: "챗브릿지 기업용 채팅",
    category: "knowledge" as ProductCategory,
    summary:
      "웹사이트 고객 상담과 사내·파트너 업무 대화를 화면 안에서 이어가는 기업용 채팅 솔루션",
    highlights: ["API UI 커스텀", "서비스 화면 임베드", "고객·사내 통합 대화"],
    problem:
      "고객·내부·파트너 문의가 채널마다 흩어져 대화 맥락을 이어가기 어렵습니다.",
    features: [
      "웹사이트 화면에서 바로 채팅",
      "API로 화면단 UI 특화",
      "사내 부서 간 업무 문의",
      "파트너·캠페인 페이지 상담",
    ],
    integrations: [],
  },
  {
    slug: "chatbot",
    name: "아이리스 기업용 챗봇",
    category: "knowledge" as ProductCategory,
    summary:
      "제품·서비스 안내와 FAQ에 대응하고, 상담이 필요하면 담당자 문의 경로로 연결하는 기업용 챗봇",
    highlights: ["제품·서비스 안내", "고객지원 FAQ", "상담 문의 연결"],
    problem:
      "반복되는 고객 문의에 상담 인력이 묶이고, 간단한 안내조차 대기 시간이 생깁니다.",
    features: [
      "제품·서비스 안내",
      "고객지원 FAQ 응대",
      "기술지원 기본 안내",
      "담당자 상담 문의 연결",
    ],
    integrations: [],
  },
  {
    slug: "knowledge-rag",
    name: "지식 검색·상담 엔진",
    category: "knowledge" as ProductCategory,
    summary:
      "사내 방대한 문서에서 1초 만에 근거 기반 답변을 찾아주는 기업용 RAG 솔루션",
    highlights: ["환각 최소화", "그룹웨어·ERP 연동", "권한별 접근 제어"],
    problem:
      "문서가 흩어져 있어 실무자가 필요한 정보를 찾는 데 과도한 시간이 소요됩니다.",
    features: [
      "근거 문서를 함께 제시하는 답변",
      "부서·직급별 권한 제어",
      "그룹웨어·ERP·메신저 연동",
    ],
    integrations: ["REST API", "웹 위젯", "SSO"],
  },
  {
    slug: "automation-agent",
    name: "데이터 분석·자동화 에이전트",
    category: "automation" as ProductCategory,
    summary:
      "반복적인 문서 처리와 데이터 분류를 자동화하는 맞춤형 워크플로우 AI",
    highlights: ["처리 속도 10배", "비정형 데이터 구조화", "워크플로우 자동화"],
    problem:
      "수작업 분류·입력으로 인한 오류와 병목이 업무 속도를 떨어뜨립니다.",
    features: [
      "문서·양식 자동 분류",
      "비정형 데이터 구조화",
      "승인 워크플로우 연동",
    ],
    integrations: ["ERP", "CRM", "사내 DB"],
  },
  {
    slug: "analytics-insight",
    name: "비즈니스 인사이트 분석",
    category: "analytics" as ProductCategory,
    summary:
      "운영 데이터를 실시간으로 해석해 의사결정에 필요한 KPI와 이상 징후를 제공합니다.",
    highlights: ["실시간 KPI", "이상 탐지", "리포트 자동화"],
    problem:
      "데이터가 쌓여도 의사결정에 바로 쓸 수 있는 인사이트로 전환되지 않습니다.",
    features: ["대시보드 자동 생성", "이상 징후 알림", "주간·월간 리포트"],
    integrations: ["BI 도구", "데이터 웨어하우스", "알림 채널"],
  },
];

export const productCategories = [
  { id: "all" as const, label: "전체" },
  { id: "knowledge" as const, label: "지식·검색" },
  { id: "automation" as const, label: "업무 자동화" },
  { id: "analytics" as const, label: "데이터 분석" },
];

export const kpis = [
  { label: "도입 기업", value: "30+" },
  { label: "협력 기관", value: "5+" },
  { label: "모델 정확도", value: "98.5%" },
  { label: "업무 시간 단축", value: "70%↓" },
  { label: "특허·인증", value: "15건" },
];

export const clientLogos = [
  "한빛금융",
  "세븐모빌리티",
  "노바제조",
  "퍼블릭클라우드",
  "메디코어",
  "로지스택",
];

export const investorLogos = [
  "알파벤처스",
  "스케일업파트너스",
  "딥테크캐피탈",
  "그로스펀드",
];

export const deploymentTiers = [
  {
    name: "Standard",
    subtitle: "클라우드 SaaS",
    audience: "빠른 도입이 필요한 스타트업·중소기업",
    infra: "멀티테넌트 클라우드 (전송·저장 암호화)",
    model: "범용 고성능 엔진",
    integration: "REST API·웹 위젯",
    access: "기본 사용자 권한",
    support: "자동 무중단 업데이트",
    timeline: "즉시 ~ 1주",
  },
  {
    name: "Enterprise",
    subtitle: "전용 클라우드 / VPC",
    audience: "데이터 격리가 필요한 중견·대기업",
    infra: "고객사 전용 독립 VPC",
    model: "도메인 특화 파인튜닝",
    integration: "ERP·그룹웨어·CRM 맞춤 API",
    access: "부서·직급별 RBAC",
    support: "전담 기술 지원",
    timeline: "2주 ~ 4주",
  },
  {
    name: "On-Premise",
    subtitle: "사내 구축형",
    audience: "망분리가 필수인 금융·공공·제조",
    infra: "사내 서버/폐쇄망 설치",
    model: "전용 경량화 모델(sLLM)",
    integration: "레거시·사내 DB 직접 연동",
    access: "SSO·전체 감사 로그",
    support: "전담 엔지니어 점검",
    timeline: "4주 ~ 8주+",
  },
];

export const adoptionSteps = [
  {
    step: "01",
    title: "도입 상담 및 요건 분석",
    duration: "1주",
    activities: "현안 진단, 데이터·보안 정책 점검, 목표 KPI 설정",
    output: "맞춤 제안서 및 예상 ROI 리포트",
  },
  {
    step: "02",
    title: "사전 기술 검증 — PoC",
    duration: "2~4주",
    activities: "샘플 데이터 기반 정확도·속도 테스트, 연동성 확인",
    output: "PoC 성능 평가 결과서",
  },
  {
    step: "03",
    title: "본 구축 및 커스터마이징",
    duration: "4~8주",
    activities: "프로덕션 배포, 도메인 학습, ERP·메신저 연동",
    output: "운영 환경, 관리자 대시보드, 매뉴얼",
  },
  {
    step: "04",
    title: "안정화 및 지속 운영",
    duration: "상시",
    activities: "모니터링, 재학습(MLOps), SLA 기술 지원",
    output: "월간 운영 리포트·성능 개선",
  },
];

export const cases = [
  {
    slug: "hanbit-finance",
    company: "한빛금융",
    industry: "금융",
    title: "고객 상담 응답 시간 68% 단축",
    summary:
      "사내 규정·상품 문서를 RAG로 연결해 상담 품질과 속도를 동시에 개선했습니다.",
    before: "평균 응대 12분",
    after: "평균 응대 3.8분",
    metrics: [
      { label: "응대 시간", value: "68%↓" },
      { label: "정확도", value: "97%" },
      { label: "도입 기간", value: "6주" },
    ],
    challenge: "상품·규정 문서가 분산되어 상담원이 즉시 답을 찾기 어려웠습니다.",
    solution: "knowledge-rag를 VPC 환경에 배포하고 상담 시스템에 위젯으로 연동했습니다.",
    result: "응대 시간이 68% 줄고, 규정 근거 제시율도 크게 향상되었습니다.",
    productSlug: "knowledge-rag",
  },
  {
    slug: "nova-manufacturing",
    company: "노바제조",
    industry: "제조",
    title: "품질 리포트 자동화로 주당 40시간 절감",
    summary:
      "비정형 검사 기록을 구조화하고 주간 품질 리포트를 자동 생성했습니다.",
    before: "수작업 리포트 주 40시간",
    after: "검토 중심 주 6시간",
    metrics: [
      { label: "업무 시간", value: "85%↓" },
      { label: "오류율", value: "42%↓" },
      { label: "도입 기간", value: "8주" },
    ],
    challenge: "검사 기록이 서식마다 달라 집계와 보고에 많은 인력이 필요했습니다.",
    solution: "automation-agent로 문서 분류·구조화 파이프라인을 구축했습니다.",
    result: "품질팀이 분석에 집중할 수 있게 되었고 보고 주기도 단축되었습니다.",
    productSlug: "automation-agent",
  },
  {
    slug: "medicore-health",
    company: "메디코어",
    industry: "헬스케어",
    title: "운영 KPI 이상 탐지로 장애 대응 강화",
    summary:
      "병원 운영 데이터를 실시간 분석해 병목과 이상 징후를 조기 감지했습니다.",
    before: "사후 보고 중심",
    after: "실시간 알림 운영",
    metrics: [
      { label: "장애 인지", value: "3.2배↑" },
      { label: "리포트 자동화", value: "90%" },
      { label: "도입 기간", value: "5주" },
    ],
    challenge: "운영 지표가 사후에야 집계되어 병목 대응이 늦었습니다.",
    solution: "analytics-insight를 SaaS로 도입하고 알림 채널과 연결했습니다.",
    result: "이상 징후 인지 속도가 빨라지고 운영 회의 준비가 자동화되었습니다.",
    productSlug: "analytics-insight",
  },
];

export const industries = ["전체", "금융", "제조", "헬스케어"] as const;

export const leadership = [
  {
    name: "남충열",
    role: "CEO",
    bio: "빅테크 AI 플랫폼 리더 출신. 산업 현장형 AI 제품화에 집중합니다.",
  },
  {
    name: "박지훈",
    role: "CTO",
    bio: "대규모 언어모델·RAG 아키텍처 연구. 국내외 AI 학회 논문 다수.",
  },
  {
    name: "최유진",
    role: "Head of Research",
    bio: "경량화 모델과 온프레미스 추론 최적화 연구를 이끕니다.",
  },
];

export const milestones = [
  { year: "2021", text: "AL AI Soft 설립(Attentive Listening), 엔터프라이즈 AI 연구 시작" },
  { year: "2022", text: "시드 투자 유치, 금융권 PoC 첫 상용화" },
  { year: "2023", text: "On-Premise 배포 라인 출시, 특허 5건 등록" },
  { year: "2024", text: "시리즈 A, 제조·헬스케어 레퍼런스 확대" },
  { year: "2025", text: "도입 기업 30+ 달성, 보안 인증 고도화" },
];

export const credentials = [
  "ISO/IEC 27001",
  "클라우드 보안 인증",
  "AI 모델 관련 특허 15건",
  "공공·금융 보안 적합성 검토 통과 레퍼런스",
];

export const techFaqs = [
  {
    q: "고객 데이터가 모델 재학습에 사용되나요?",
    a: "기본 정책상 고객 데이터는 타 고객 모델 학습에 사용되지 않습니다. On-Premise·VPC에서는 고객 환경 내에서만 처리됩니다.",
  },
  {
    q: "최소 하드웨어(GPU) 사양은 어떻게 되나요?",
    a: "SaaS는 별도 GPU가 필요 없습니다. On-Premise는 워크로드에 따라 GPU 1장부터 제안하며, PoC 단계에서 산정합니다.",
  },
  {
    q: "기존 ERP·그룹웨어와 연동할 수 있나요?",
    a: "REST API, 웹 위젯, 맞춤 커넥터를 제공합니다. Enterprise 이상에서 ERP·CRM 맞춤 연동이 가능합니다.",
  },
];

export const articles = [
  {
    type: "blog" as const,
    slug: "rag-grounding-checklist",
    title: "엔터프라이즈 RAG에서 환각을 줄이는 5가지 체크리스트",
    excerpt: "근거 검색, 권한 필터, 평가 파이프라인을 실무 관점에서 정리했습니다.",
    date: "2025-11-12",
    category: "테크 블로그",
  },
  {
    type: "blog" as const,
    slug: "onprem-sllms",
    title: "폐쇄망 sLLM 운영, 어디에 비용을 써야 할까",
    excerpt: "추론 지연, 모델 경량화, 모니터링 SLA를 중심으로 본 On-Premise 가이드입니다.",
    date: "2025-10-03",
    category: "테크 블로그",
  },
  {
    type: "press" as const,
    slug: "series-a-announcement",
    title: "AL AI Soft, 시리즈 A 유치… 산업 AI 고도화 가속",
    excerpt: "엔터프라이즈 배포와 보안 역량을 인정받아 성장 자금을 확보했습니다.",
    date: "2025-09-18",
    category: "언론보도",
  },
  {
    type: "press" as const,
    slug: "finance-poc-result",
    title: "금융권 PoC에서 상담 정확도 97% 기록",
    excerpt: "대형 금융사와의 PoC에서 응답 품질과 보안 요건을 동시에 충족했습니다.",
    date: "2025-08-01",
    category: "언론보도",
  },
];

export const downloads = [
  {
    id: "product-catalog",
    title: "제품 카탈로그 PDF",
    description: "솔루션 라인업과 배포 방식을 한눈에 보는 소개서",
    href: "#",
  },
  {
    id: "security-whitepaper",
    title: "보안·아키텍처 백서",
    description: "데이터 흐름, 암호화, 배포 옵션을 정리한 기술 백서",
    href: "#",
  },
  {
    id: "ir-deck",
    title: "IR 소개서",
    description: "성장성·기술 해자·리더십을 요약한 투자자용 자료",
    href: "#",
  },
];

export const jobs = [
  {
    id: "ml-engineer",
    title: "ML Engineer",
    team: "AI Platform",
    location: "서울 · Hybrid",
    type: "정규직",
    summary: "RAG·경량화 모델 파이프라인을 설계하고 성능을 개선합니다.",
    responsibilities: [
      "검색·생성 파이프라인 고도화",
      "평가 지표 및 모니터링 구축",
      "온프레미스 추론 최적화",
    ],
    requirements: [
      "Python 기반 ML 서비스 경험",
      "LLM/RAG 실무 경험",
      "협업과 문서화에 익숙한 분",
    ],
  },
  {
    id: "solutions-architect",
    title: "Solutions Architect",
    team: "Customer Success",
    location: "서울 · On-site",
    type: "정규직",
    summary: "고객 요건을 제품 아키텍처로 번역하고 PoC부터 구축을 리드합니다.",
    responsibilities: [
      "도입 요건 분석 및 제안",
      "보안·연동 설계",
      "PoC·구축 기술 리딩",
    ],
    requirements: [
      "B2B 솔루션 도입 경험",
      "클라우드/보안 기본 이해",
      "고객 커뮤니케이션 역량",
    ],
  },
  {
    id: "frontend-engineer",
    title: "Frontend Engineer",
    team: "Product",
    location: "서울 · Hybrid",
    type: "정규직",
    summary: "엔터프라이즈 콘솔과 마케팅 사이트의 경험을 만듭니다.",
    responsibilities: [
      "Next.js 기반 제품 UI 개발",
      "디자인 시스템 유지",
      "성능·접근성 개선",
    ],
    requirements: [
      "React/TypeScript 숙련",
      "디자인 협업 경험",
      "품질과 디테일을 중시하는 분",
    ],
  },
];

export function getProduct(slug: string) {
  return products.find((p) => p.slug === slug);
}

export function getCase(slug: string) {
  return cases.find((c) => c.slug === slug);
}

export function getArticle(type: string, slug: string) {
  return articles.find((a) => a.type === type && a.slug === slug);
}

export function getJob(id: string) {
  return jobs.find((j) => j.id === id);
}
