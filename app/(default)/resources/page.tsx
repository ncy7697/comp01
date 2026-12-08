import Link from "next/link";
import PageIllustration from "@/components/page-illustration";
import PageHero from "@/components/ui/page-hero";
import Cta from "@/components/cta";
import { articles, downloads } from "@/lib/content";

export const metadata = {
  title: "인사이트",
  description: "테크 블로그, 언론보도, 자료 다운로드 허브입니다.",
};

export default function ResourcesPage() {
  return (
    <>
      <PageIllustration />
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <PageHero
          eyebrow="Resources"
          title="인사이트 & 뉴스"
          description="기술 아티클, 보도자료, 백서·소개서를 한곳에서 확인하세요."
        />
        <div className="mb-10 flex flex-wrap justify-center gap-2 text-sm">
          <Link href="/resources/blog" className="rounded-full bg-gray-900 px-3 py-1.5 text-indigo-200/80 hover:text-white">
            테크 블로그
          </Link>
          <Link href="/resources/press" className="rounded-full bg-gray-900 px-3 py-1.5 text-indigo-200/80 hover:text-white">
            언론보도
          </Link>
          <Link href="/resources/downloads" className="rounded-full bg-gray-900 px-3 py-1.5 text-indigo-200/80 hover:text-white">
            자료 다운로드
          </Link>
        </div>

        <div className="grid gap-6 pb-12 md:grid-cols-2">
          {articles.map((article) => (
            <Link
              key={`${article.type}-${article.slug}`}
              href={`/resources/${article.type}/${article.slug}`}
              className="rounded-2xl border border-gray-800 bg-gray-900/40 p-6 transition hover:border-indigo-500/40"
            >
              <div className="mb-2 text-sm text-indigo-300">{article.category}</div>
              <h2 className="mb-2 text-lg font-semibold text-gray-100">
                {article.title}
              </h2>
              <p className="text-sm text-indigo-200/65">{article.excerpt}</p>
              <div className="mt-4 text-xs text-gray-500">{article.date}</div>
            </Link>
          ))}
        </div>

        <section className="border-t border-gray-800 py-12">
          <h2 className="mb-6 font-nacelle text-2xl font-semibold text-gray-100">
            자료 다운로드
          </h2>
          <div className="grid gap-4 md:grid-cols-3">
            {downloads.map((item) => (
              <Link
                key={item.id}
                href="/resources/downloads"
                className="rounded-2xl border border-gray-800 bg-gray-900/40 p-5"
              >
                <h3 className="mb-2 font-medium text-gray-100">{item.title}</h3>
                <p className="text-sm text-indigo-200/65">{item.description}</p>
              </Link>
            ))}
          </div>
        </section>
      </div>
      <Cta />
    </>
  );
}
