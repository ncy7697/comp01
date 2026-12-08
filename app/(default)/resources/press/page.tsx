import Link from "next/link";
import PageIllustration from "@/components/page-illustration";
import PageHero from "@/components/ui/page-hero";
import { articles } from "@/lib/content";

export const metadata = {
  title: "언론보도",
  description: "AL AI Soft 관련 언론보도 및 PR",
};

export default function PressPage() {
  const posts = articles.filter((a) => a.type === "press");

  return (
    <>
      <PageIllustration />
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <PageHero eyebrow="Press" title="언론보도" description="성장과 성과를 알리는 보도자료를 모았습니다." />
        <div className="grid gap-6 pb-16 md:grid-cols-2">
          {posts.map((post) => (
            <Link
              key={post.slug}
              href={`/resources/press/${post.slug}`}
              className="rounded-2xl border border-gray-800 bg-gray-900/40 p-6 transition hover:border-indigo-500/40"
            >
              <h2 className="mb-2 text-lg font-semibold text-gray-100">{post.title}</h2>
              <p className="text-sm text-indigo-200/65">{post.excerpt}</p>
              <div className="mt-4 text-xs text-gray-500">{post.date}</div>
            </Link>
          ))}
        </div>
      </div>
    </>
  );
}
