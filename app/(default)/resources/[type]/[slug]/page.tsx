import Link from "next/link";
import { notFound } from "next/navigation";
import PageIllustration from "@/components/page-illustration";
import PageHero from "@/components/ui/page-hero";
import { articles, getArticle } from "@/lib/content";

export function generateStaticParams() {
  return articles.map((article) => ({
    type: article.type,
    slug: article.slug,
  }));
}

export function generateMetadata({
  params,
}: {
  params: Promise<{ type: string; slug: string }>;
}) {
  return params.then(({ type, slug }) => {
    const article = getArticle(type, slug);
    return {
      title: article?.title ?? "인사이트",
      description: article?.excerpt,
    };
  });
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ type: string; slug: string }>;
}) {
  const { type, slug } = await params;
  if (type !== "blog" && type !== "press") notFound();
  const article = getArticle(type, slug);
  if (!article) notFound();

  return (
    <>
      <PageIllustration />
      <article className="mx-auto max-w-3xl px-4 sm:px-6">
        <PageHero
          eyebrow={article.category}
          title={article.title}
          description={article.excerpt}
        />
        <div className="mb-6 text-sm text-gray-500">{article.date}</div>
        <div className="space-y-4 pb-12 text-indigo-200/75">
          <p>
            {article.excerpt} 본 페이지는 1차 정적 콘텐츠로, 이후 CMS 연동 시
            본문·이미지가 확장됩니다.
          </p>
          <p>
            AL AI Soft는 엔터프라이즈 환경에서 검증 가능한 AI 도입을 목표로,
            보안·연동·운영 지표를 함께 설계합니다. 관련 자료가 필요하시면
            다운로드 센터 또는 문의 페이지를 이용해 주세요.
          </p>
        </div>
        <div className="flex flex-wrap gap-3 pb-16">
          <Link
            href={`/resources/${article.type}`}
            className="btn bg-gray-800 text-gray-200"
          >
            목록으로
          </Link>
          <Link
            href="/resources/downloads"
            className="btn bg-linear-to-t from-indigo-600 to-indigo-500 text-white"
          >
            자료 다운로드
          </Link>
        </div>
      </article>
    </>
  );
}
