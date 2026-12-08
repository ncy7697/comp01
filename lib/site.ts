export const site = {
  name: "에더랩스",
  nameEn: "Aether Labs",
  tagline: "엔터프라이즈 AI로 비즈니스의 복잡한 데이터를 해결합니다",
  description:
    "자체 개발 AI 엔진으로 기업의 업무 효율을 극대화하고, 안전하게 확장 가능한 디지털 전환을 지원합니다.",
  ceo: "김도현",
  businessNumber: "000-00-00000",
  address: "서울특별시 강남구 테헤란로 000, 00층",
  phone: "02-0000-0000",
  fax: "02-0000-0001",
  email: "contact@aetherlabs.ai",
  cpo: "이서연",
  copyright: "© Aether Labs. All rights reserved.",
};

export const navItems = [
  {
    label: "회사소개",
    href: "/company",
    children: [
      { label: "비전·미션", href: "/company#vision" },
      { label: "리더십", href: "/company#leadership" },
      { label: "연혁", href: "/company#history" },
      { label: "투자·파트너", href: "/company#partners" },
      { label: "인증·특허", href: "/company#credentials" },
    ],
  },
  {
    label: "솔루션",
    href: "/solutions",
    children: [
      { label: "제품 라인업", href: "/solutions" },
      { label: "아이리스 챗봇", href: "/solutions/chatbot" },
      { label: "AI 엔진·아키텍처", href: "/solutions/architecture" },
      { label: "산업별 적용", href: "/solutions/use-cases" },
      { label: "보안·컴플라이언스", href: "/solutions/security" },
    ],
  },
  {
    label: "도입사례",
    href: "/cases",
    children: [
      { label: "성공 스토리", href: "/cases" },
      { label: "ROI 리포트", href: "/cases?view=roi" },
    ],
  },
  {
    label: "인사이트",
    href: "/resources",
    children: [
      { label: "테크 블로그", href: "/resources/blog" },
      { label: "언론보도", href: "/resources/press" },
      { label: "자료 다운로드", href: "/resources/downloads" },
    ],
  },
  {
    label: "인재채용",
    href: "/careers",
    children: [
      { label: "팀 문화", href: "/careers#culture" },
      { label: "채용 공고", href: "/careers#jobs" },
    ],
  },
] as const;

export const contactTypes = [
  { id: "sales", label: "솔루션 도입 및 견적 문의", query: "sales" },
  { id: "demo", label: "제품 데모(PoC) 신청", query: "demo" },
  { id: "ir", label: "투자(IR) 및 제휴 문의", query: "ir" },
] as const;

export type ContactTypeId = (typeof contactTypes)[number]["id"];
