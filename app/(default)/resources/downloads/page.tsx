import PageIllustration from "@/components/page-illustration";
import PageHero from "@/components/ui/page-hero";
import { downloads } from "@/lib/content";

export const metadata = {
  title: "자료 다운로드",
  description: "제품 카탈로그, 보안 백서, IR 소개서를 다운로드하세요.",
};

export default function DownloadsPage() {
  return (
    <>
      <PageIllustration />
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <PageHero
          eyebrow="Downloads"
          title="백서·소개서 다운로드"
          description="1차에서는 직접 다운로드 링크를 제공합니다. 리드 게이트는 후속 연동 가능합니다."
        />
        <div className="grid gap-4 pb-16 md:grid-cols-3">
          {downloads.map((item) => (
            <a
              key={item.id}
              href={item.href}
              className="rounded-2xl border border-gray-800 bg-gray-900/40 p-6 transition hover:border-indigo-500/40"
            >
              <h2 className="mb-2 text-lg font-semibold text-gray-100">
                {item.title}
              </h2>
              <p className="mb-4 text-sm text-indigo-200/65">{item.description}</p>
              <span className="text-sm text-indigo-400">다운로드 →</span>
            </a>
          ))}
        </div>
      </div>
    </>
  );
}
