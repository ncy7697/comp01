import Link from "next/link";
import PageIllustration from "@/components/page-illustration";
import PageHero from "@/components/ui/page-hero";
import Cta from "@/components/cta";
import { jobs } from "@/lib/content";

export const metadata = {
  title: "인재채용",
  description: "팀 문화와 진행 중인 채용 공고를 확인하세요.",
};

export default function CareersPage() {
  return (
    <>
      <PageIllustration />
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <PageHero
          eyebrow="Careers"
          title="함께 현장형 AI를 만드실 분을 찾습니다"
          description="빠른 성장과 깊은 기술 탐구가 공존하는 팀을 만들고 있습니다."
        />

        <section id="culture" className="scroll-mt-28 border-t border-gray-800 py-14">
          <h2 className="mb-4 font-nacelle text-2xl font-semibold text-gray-100">
            팀 문화 및 일하는 방식
          </h2>
          <div className="grid gap-4 md:grid-cols-3">
            {[
              ["고객 현장 우선", "데모보다 운영 가능한 제품을 기준으로 의사결정합니다."],
              ["보안을 기본값으로", "엔터프라이즈 요구를 나중이 아니라 설계 단계에서 반영합니다."],
              ["작은 실험, 빠른 학습", "PoC와 측정 가능한 KPI로 가설을 검증합니다."],
            ].map(([title, desc]) => (
              <article
                key={title}
                className="rounded-2xl border border-gray-800 bg-gray-900/40 p-5"
              >
                <h3 className="mb-2 font-medium text-gray-100">{title}</h3>
                <p className="text-sm text-indigo-200/65">{desc}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="jobs" className="scroll-mt-28 border-t border-gray-800 py-14">
          <h2 className="mb-6 font-nacelle text-2xl font-semibold text-gray-100">
            진행 중인 채용 공고
          </h2>
          <div className="space-y-4">
            {jobs.map((job) => (
              <Link
                key={job.id}
                href={`/careers/${job.id}`}
                className="block rounded-2xl border border-gray-800 bg-gray-900/40 p-6 transition hover:border-indigo-500/40"
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-100">
                      {job.title}
                    </h3>
                    <p className="mt-1 text-sm text-indigo-200/65">
                      {job.team} · {job.location} · {job.type}
                    </p>
                  </div>
                  <span className="text-sm text-indigo-400">상세 보기 →</span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </div>
      <Cta />
    </>
  );
}
