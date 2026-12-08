import Link from "next/link";
import SectionHeading from "@/components/ui/section-heading";
import { deploymentTiers } from "@/lib/content";

export default function SecurityArchitecture() {
  return (
    <section className="relative">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="border-t py-12 [border-image:linear-gradient(to_right,transparent,--theme(--color-slate-400/.25),transparent)1] md:py-20">
          <SectionHeading
            eyebrow="Security"
            title="기업 데이터는 외부로 단 한 줄도 유출되지 않습니다"
            description="고객사 전용 독립 환경과 암호화를 통해 금융·공공기관 수준의 보안 기준을 충족합니다."
          />

          <div className="grid gap-4 md:grid-cols-3">
            {deploymentTiers.map((tier) => (
              <div
                key={tier.name}
                className="rounded-2xl border border-gray-800 bg-gray-900/40 p-6"
              >
                <div className="mb-1 text-sm text-indigo-300">{tier.subtitle}</div>
                <h3 className="mb-3 font-nacelle text-xl font-semibold text-gray-100">
                  {tier.name}
                </h3>
                <p className="mb-4 text-sm text-indigo-200/65">{tier.audience}</p>
                <dl className="space-y-2 text-sm text-gray-400">
                  <div>
                    <dt className="text-gray-500">인프라</dt>
                    <dd>{tier.infra}</dd>
                  </div>
                  <div>
                    <dt className="text-gray-500">도입 기간</dt>
                    <dd>{tier.timeline}</dd>
                  </div>
                </dl>
              </div>
            ))}
          </div>

          <div className="mt-8 text-center">
            <Link
              href="/solutions/security"
              className="text-sm font-medium text-indigo-400 transition hover:text-indigo-300"
            >
              기술 백서 보기 →
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
