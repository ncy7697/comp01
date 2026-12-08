import Link from "next/link";
import PageIllustration from "@/components/page-illustration";
import PageHero from "@/components/ui/page-hero";
import Cta from "@/components/cta";
import { cases } from "@/lib/content";

export const metadata = {
  title: "산업별 적용",
  description: "금융·제조·헬스케어 등 산업별 AI 적용 사례 허브입니다.",
};

export default function UseCasesPage() {
  return (
    <>
      <PageIllustration />
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <PageHero
          eyebrow="Use Cases"
          title="산업별 적용 사례"
          description="기능이 아니라 해결하는 문제 중심으로 산업별 도입 패턴을 정리했습니다."
        />
        <div className="grid gap-6 pb-16 md:grid-cols-3">
          {cases.map((item) => (
            <Link
              key={item.slug}
              href={`/cases/${item.slug}`}
              className="rounded-2xl border border-gray-800 bg-gray-900/40 p-6 transition hover:border-indigo-500/40"
            >
              <div className="mb-2 text-sm text-indigo-300">{item.industry}</div>
              <h2 className="mb-2 text-lg font-semibold text-gray-100">
                {item.company}
              </h2>
              <p className="text-sm text-indigo-200/65">{item.summary}</p>
            </Link>
          ))}
        </div>
      </div>
      <Cta />
    </>
  );
}
