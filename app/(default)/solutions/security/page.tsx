import Link from "next/link";
import PageIllustration from "@/components/page-illustration";
import PageHero from "@/components/ui/page-hero";
import Cta from "@/components/cta";
import { deploymentTiers } from "@/lib/content";

export const metadata = {
  title: "보안·컴플라이언스",
  description: "SaaS, VPC, On-Premise 배포와 데이터 보안 정책을 안내합니다.",
};

export default function SecurityPage() {
  return (
    <>
      <PageIllustration />
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <PageHero
          eyebrow="Security"
          title="기업 데이터는 외부로 단 한 줄도 유출되지 않습니다"
          description="고객사 전용 독립 환경 구축과 암호화를 통해 금융·공공 수준의 보안 기준을 충족합니다."
        />
        <div className="grid gap-4 pb-10 md:grid-cols-3">
          {deploymentTiers.map((tier) => (
            <article
              key={tier.name}
              className="rounded-2xl border border-gray-800 bg-gray-900/40 p-6"
            >
              <h2 className="mb-2 text-xl font-semibold text-gray-100">
                {tier.name}
              </h2>
              <p className="mb-4 text-sm text-indigo-200/65">{tier.infra}</p>
              <p className="text-sm text-gray-400">{tier.access}</p>
            </article>
          ))}
        </div>
        <ul className="mb-12 space-y-3 text-indigo-200/70">
          <li>· 전송 중·저장 중 암호화</li>
          <li>· 부서·직급별 접근 제어 및 감사 로그</li>
          <li>· 폐쇄망 On-Premise 배포 지원</li>
          <li>· 고객 데이터의 타 고객 학습 미사용 정책</li>
        </ul>
        <div className="pb-16">
          <Link href="/resources/downloads" className="btn bg-linear-to-t from-indigo-600 to-indigo-500 text-white">
            기술 백서 보기
          </Link>
        </div>
      </div>
      <Cta />
    </>
  );
}
