import Link from "next/link";
import PageIllustration from "@/components/page-illustration";
import PageHero from "@/components/ui/page-hero";
import ProductCatalog from "@/components/product-catalog";
import Cta from "@/components/cta";
import {
  adoptionSteps,
  deploymentTiers,
  techFaqs,
} from "@/lib/content";

export const metadata = {
  title: "솔루션",
  description: "모듈형 AI 제품군과 배포 방식, 도입 프로세스를 안내합니다.",
};

export default function SolutionsPage() {
  return (
    <>
      <PageIllustration />
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <PageHero
          eyebrow="Solutions"
          title="귀사의 비즈니스 환경에 최적화된 모듈형 AI 제품군"
          description="클라우드 SaaS부터 폐쇄망 구축까지, 기업의 보안 정책과 인프라 규모에 맞춰 유연하게 도입할 수 있습니다."
        />
        <div className="mb-8 flex flex-wrap justify-center gap-2 text-sm">
          <Link href="/solutions/chat" className="rounded-full bg-gray-900 px-3 py-1.5 text-indigo-200/80 hover:text-white">
            챗브릿지 채팅
          </Link>
          <Link href="/solutions/chatbot" className="rounded-full bg-gray-900 px-3 py-1.5 text-indigo-200/80 hover:text-white">
            아이리스 챗봇
          </Link>
          <Link href="/solutions/architecture" className="rounded-full bg-gray-900 px-3 py-1.5 text-indigo-200/80 hover:text-white">
            AI 엔진·아키텍처
          </Link>
          <Link href="/solutions/use-cases" className="rounded-full bg-gray-900 px-3 py-1.5 text-indigo-200/80 hover:text-white">
            산업별 적용
          </Link>
          <Link href="/solutions/security" className="rounded-full bg-gray-900 px-3 py-1.5 text-indigo-200/80 hover:text-white">
            보안·컴플라이언스
          </Link>
        </div>
      </div>

      <ProductCatalog />

      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <section className="border-t border-gray-800 py-14">
          <h2 className="mb-6 font-nacelle text-2xl font-semibold text-gray-100">
            배포 방식·등급별 비교
          </h2>
          <div className="overflow-x-auto">
            <table className="min-w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-gray-800 text-gray-300">
                  <th className="px-3 py-3">구분</th>
                  {deploymentTiers.map((tier) => (
                    <th key={tier.name} className="px-3 py-3">
                      {tier.name}
                      <div className="font-normal text-indigo-300/80">
                        {tier.subtitle}
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="text-indigo-200/70">
                {[
                  ["추천 대상", "audience"],
                  ["인프라 및 보안", "infra"],
                  ["AI 모델 구성", "model"],
                  ["사내 시스템 연동", "integration"],
                  ["권한 및 감사", "access"],
                  ["유지보수", "support"],
                  ["도입 소요 기간", "timeline"],
                ].map(([label, key]) => (
                  <tr key={label} className="border-b border-gray-900 align-top">
                    <th className="px-3 py-3 font-medium text-gray-300">{label}</th>
                    {deploymentTiers.map((tier) => (
                      <td key={tier.name} className="px-3 py-3">
                        {tier[key as keyof typeof tier]}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="border-t border-gray-800 py-14">
          <h2 className="mb-6 font-nacelle text-2xl font-semibold text-gray-100">
            표준 도입 프로세스
          </h2>
          <div className="grid gap-4 md:grid-cols-2">
            {adoptionSteps.map((step) => (
              <article
                key={step.step}
                className="rounded-2xl border border-gray-800 bg-gray-900/40 p-6"
              >
                <div className="mb-2 text-sm text-indigo-300">
                  Step {step.step} · {step.duration}
                </div>
                <h3 className="mb-2 text-lg font-medium text-gray-100">
                  {step.title}
                </h3>
                <p className="mb-2 text-sm text-indigo-200/65">{step.activities}</p>
                <p className="text-sm text-gray-400">산출물: {step.output}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="border-t border-gray-800 py-14">
          <h2 className="mb-4 font-nacelle text-2xl font-semibold text-gray-100">
            기술 아키텍처 요약
          </h2>
          <div className="mb-8 rounded-2xl border border-gray-800 bg-gray-900/40 p-6 text-center text-sm text-indigo-200/75 md:text-base">
            데이터 입력 → 전처리 → AI 추론 → 보안 필터링 → 결과 출력
          </div>
          <h3 className="mb-4 text-lg font-medium text-gray-100">Tech FAQ</h3>
          <div className="space-y-4">
            {techFaqs.map((faq) => (
              <details
                key={faq.q}
                className="rounded-xl border border-gray-800 bg-gray-900/40 p-4"
              >
                <summary className="cursor-pointer font-medium text-gray-200">
                  {faq.q}
                </summary>
                <p className="mt-3 text-sm text-indigo-200/65">{faq.a}</p>
              </details>
            ))}
          </div>
          <div className="mt-8">
            <Link href="/resources/downloads" className="btn bg-gray-800 text-gray-200">
              제품 카탈로그 PDF 다운로드
            </Link>
          </div>
        </section>
      </div>
      <Cta />
    </>
  );
}
