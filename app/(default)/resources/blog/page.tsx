import Link from "next/link";
import PageIllustration from "@/components/page-illustration";
import PageHero from "@/components/ui/page-hero";
import { articles } from "@/lib/content";

export const metadata = {
  title: "테크 블로그",
  description: "AL AI Soft 엔지니어링·AI 기술 아티클",
};

export default function BlogPage() {
  const posts = articles.filter((a) => a.type === "blog");

  return (
    <>
      <PageIllustration />
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <PageHero eyebrow="Blog" title="테크 블로그" description="엔지니어링 역량을 보여주는 기술 아티클입니다." />
        <div className="grid gap-6 pb-16 md:grid-cols-2">
          {posts.map((post) => (
            <Link
              key={post.slug}
              href={`/resources/blog/${post.slug}`}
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
