import { chatBridge } from "@/lib/products/chat-bridge";
import { irisChatbot } from "@/lib/products/iris-chatbot";

export const site = {
  /** Attentive Listening → AL + AI Soft */
  name: "AL AI Soft",
  nameEn: "AL AI Soft",
  nameMeaning: "Attentive Listening",
  tagline: "경청에서 시작되는 엔터프라이즈 AI",
  description:
    "Attentive Listening(AL)을 바탕으로, 기업의 고객·업무 대화를 더 정확히 이해하고 연결하는 AI 소프트웨어를 만듭니다.",
  ceo: "남충열",
  address: "경기도 용인시 기흥구 보라동 575-1",
  phone: "02-0000-0000",
  fax: "02-0000-0001",
  email: "ncy0002@gmail.com",
  cpo: "이서연",
  copyright: "© AL AI Soft. All rights reserved.",
  logo: {
    mark: "/images/logo-al-ai-soft.svg",
    markRaster: "/images/al-ai-soft-mark.jpg",
  },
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
      { label: `${chatBridge.name} 채팅`, href: chatBridge.path },
      { label: `${irisChatbot.name} 챗봇`, href: irisChatbot.path },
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
