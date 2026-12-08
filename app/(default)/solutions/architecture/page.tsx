import Link from "next/link";
import PageIllustration from "@/components/page-illustration";
import PageHero from "@/components/ui/page-hero";
import Cta from "@/components/cta";

export const metadata = {
  title: "AI 엔진·아키텍처",
  description: "핵심 AI 엔진과 데이터 흐름 아키텍처를 소개합니다.",
};

const stages = [
  { title: "데이터 입력", desc: "문서·DB·API·메신저 등 사내 소스 연결" },
  { title: "전처리", desc: "청킹, 임베딩, 권한 메타데이터 태깅" },
  { title: "AI 추론", desc: "도메인 특화 RAG / 에이전트 / 분석 엔진" },
  { title: "보안 필터링", desc: "접근제어, 마스킹, 감사 로그" },
  { title: "결과 출력", desc: "근거 포함 답변, 워크플로, 대시보드" },
];

export default function ArchitecturePage() {
  return (
    <>
      <PageIllustration />
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <PageHero
          eyebrow="Architecture"
          title="타협 없는 기술적 해자, 독자 AI 아키텍처"
          description="데이터 보안과 연산 비용을 동시에 고려한 엔터프라이즈 AI 엔진을 구축합니다."
        />
        <div className="grid gap-4 pb-16 md:grid-cols-5">
          {stages.map((stage, index) => (
            <div
              key={stage.title}
              className="rounded-2xl border border-gray-800 bg-gray-900/40 p-5"
            >
              <div className="mb-2 text-xs text-indigo-300">0{index + 1}</div>
              <h2 className="mb-2 font-medium text-gray-100">{stage.title}</h2>
              <p className="text-sm text-indigo-200/65">{stage.desc}</p>
            </div>
          ))}
        </div>
        <div className="pb-16 text-center">
          <Link href="/solutions/security" className="btn bg-gray-800 text-gray-200">
            보안·컴플라이언스 보기
          </Link>
        </div>
      </div>
      <Cta />
    </>
  );
}
