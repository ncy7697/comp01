import Link from "next/link";
import SectionHeading from "@/components/ui/section-heading";
import { articles } from "@/lib/content";

export default function InsightsHighlight() {
  const latest = articles.slice(0, 3);

  return (
    <section>
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="border-t py-12 [border-image:linear-gradient(to_right,transparent,--theme(--color-slate-400/.25),transparent)1] md:py-20">
          <SectionHeading
            eyebrow="Resources"
            title="최신 인사이트 & 뉴스"
            description="기술 블로그와 보도자료로 엔지니어링 역량과 성장성을 확인하세요."
          />
          <div className="grid gap-6 md:grid-cols-3">
            {latest.map((article) => (
              <Link
                key={`${article.type}-${article.slug}`}
                href={`/resources/${article.type}/${article.slug}`}
                className="rounded-2xl border border-gray-800 bg-gray-900/40 p-6 transition hover:border-indigo-500/40"
              >
                <div className="mb-2 text-sm text-indigo-300">{article.category}</div>
                <h3 className="mb-2 font-nacelle text-lg font-semibold text-gray-100">
                  {article.title}
                </h3>
                <p className="text-sm text-indigo-200/65">{article.excerpt}</p>
                <div className="mt-4 text-xs text-gray-500">{article.date}</div>
              </Link>
            ))}
          </div>
          <div className="mt-8 text-center">
            <Link href="/resources" className="text-sm text-indigo-400 hover:text-indigo-300">
              인사이트 더 보기 →
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
