import Link from "next/link";
import PageIllustration from "@/components/page-illustration";
import PageHero from "@/components/ui/page-hero";
import Cta from "@/components/cta";
import {
  credentials,
  leadership,
  milestones,
  investorLogos,
  clientLogos,
} from "@/lib/content";

export const metadata = {
  title: "회사소개",
  description: "비전, 리더십, 연혁, 투자·파트너, 인증·특허를 소개합니다.",
};

export default function CompanyPage() {
  return (
    <>
      <PageIllustration />
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <PageHero
          eyebrow="AL AI Soft · Attentive Listening"
          title="경청에서 시작해, 산업 현장에서 실제로 작동하는 AI"
          description="Attentive Listening을 바탕으로 기업의 실제 비즈니스 문제를 해결하고, 실질적인 ROI를 만들어내는 실용적 AI에 집중합니다."
        />

        <nav className="mb-12 flex flex-wrap justify-center gap-2 text-sm">
          {[
            ["vision", "비전·미션"],
            ["leadership", "리더십"],
            ["history", "연혁"],
            ["partners", "투자·파트너"],
            ["credentials", "인증·특허"],
          ].map(([id, label]) => (
            <a
              key={id}
              href={`#${id}`}
              className="rounded-full bg-gray-900 px-3 py-1.5 text-indigo-200/80 hover:text-white"
            >
              {label}
            </a>
          ))}
        </nav>

        <section id="vision" className="scroll-mt-28 border-t border-gray-800 py-14">
          <h2 className="mb-4 font-nacelle text-2xl font-semibold text-gray-100">
            비전 및 미션
          </h2>
          <p className="max-w-3xl text-indigo-200/70">
            화려한 데모가 아닌, 기업의 실제 비즈니스 문제를 해결하고 실질적인
            ROI를 만들어내는 실용적 AI 기술에 집중합니다. 데이터 보안과 연산
            비용 문제를 동시에 해결하는 독자 아키텍처로 현장 도입을 가속합니다.
          </p>
        </section>

        <section id="leadership" className="scroll-mt-28 border-t border-gray-800 py-14">
          <h2 className="mb-6 font-nacelle text-2xl font-semibold text-gray-100">
            핵심 리더십 / AI 연구진
          </h2>
          <div className="grid gap-4 md:grid-cols-3">
            {leadership.map((person) => (
              <article
                key={person.name}
                className="rounded-2xl border border-gray-800 bg-gray-900/40 p-6"
              >
                <div className="text-sm text-indigo-300">{person.role}</div>
                <h3 className="mt-1 text-lg font-medium text-gray-100">
                  {person.name}
                </h3>
                <p className="mt-3 text-sm text-indigo-200/65">{person.bio}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="history" className="scroll-mt-28 border-t border-gray-800 py-14">
          <h2 className="mb-6 font-nacelle text-2xl font-semibold text-gray-100">
            연혁 및 주요 마일스톤
          </h2>
          <ol className="space-y-4">
            {milestones.map((item) => (
              <li key={item.year} className="flex gap-4">
                <div className="w-16 shrink-0 font-semibold text-indigo-300">
                  {item.year}
                </div>
                <div className="text-indigo-200/70">{item.text}</div>
              </li>
            ))}
          </ol>
        </section>

        <section id="partners" className="scroll-mt-28 border-t border-gray-800 py-14">
          <h2 className="mb-6 font-nacelle text-2xl font-semibold text-gray-100">
            투자 현황 및 파트너사
          </h2>
          <div className="mb-4 text-sm text-gray-400">투자사·협력기관</div>
          <div className="mb-8 grid grid-cols-2 gap-3 md:grid-cols-4">
            {investorLogos.map((name) => (
              <div
                key={name}
                className="rounded-xl border border-gray-800 bg-gray-900/40 px-3 py-4 text-center text-sm text-indigo-200/70"
              >
                {name}
              </div>
            ))}
          </div>
          <div className="mb-4 text-sm text-gray-400">주요 고객·파트너</div>
          <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
            {clientLogos.map((name) => (
              <div
                key={name}
                className="rounded-xl border border-gray-800 bg-gray-900/40 px-3 py-4 text-center text-sm text-indigo-200/70"
              >
                {name}
              </div>
            ))}
          </div>
        </section>

        <section id="credentials" className="scroll-mt-28 border-t border-gray-800 py-14">
          <h2 className="mb-6 font-nacelle text-2xl font-semibold text-gray-100">
            인증 / 특허 / 수상
          </h2>
          <ul className="grid gap-3 md:grid-cols-2">
            {credentials.map((item) => (
              <li
                key={item}
                className="rounded-xl border border-gray-800 bg-gray-900/40 px-4 py-3 text-indigo-200/75"
              >
                {item}
              </li>
            ))}
          </ul>
          <div className="mt-10">
            <Link
              href="/contact?type=ir"
              className="btn bg-linear-to-t from-indigo-600 to-indigo-500 text-white"
            >
              투자(IR) 문의하기
            </Link>
          </div>
        </section>
      </div>
      <Cta />
    </>
  );
}
