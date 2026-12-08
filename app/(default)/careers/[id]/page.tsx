import Link from "next/link";
import { notFound } from "next/navigation";
import PageIllustration from "@/components/page-illustration";
import PageHero from "@/components/ui/page-hero";
import { getJob, jobs } from "@/lib/content";
import { site } from "@/lib/site";

export function generateStaticParams() {
  return jobs.map((job) => ({ id: job.id }));
}

export function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  return params.then(({ id }) => {
    const job = getJob(id);
    return {
      title: job ? `${job.title} 채용` : "채용",
      description: job?.summary,
    };
  });
}

export default async function JobDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const job = getJob(id);
  if (!job) notFound();

  return (
    <>
      <PageIllustration />
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <PageHero
          eyebrow={`${job.team} · ${job.type}`}
          title={job.title}
          description={`${job.location} · ${job.summary}`}
        />
        <section className="mb-8 rounded-2xl border border-gray-800 bg-gray-900/40 p-6">
          <h2 className="mb-3 text-lg font-semibold text-gray-100">담당 업무</h2>
          <ul className="space-y-2 text-indigo-200/70">
            {job.responsibilities.map((item) => (
              <li key={item}>· {item}</li>
            ))}
          </ul>
        </section>
        <section className="mb-10 rounded-2xl border border-gray-800 bg-gray-900/40 p-6">
          <h2 className="mb-3 text-lg font-semibold text-gray-100">자격 요건</h2>
          <ul className="space-y-2 text-indigo-200/70">
            {job.requirements.map((item) => (
              <li key={item}>· {item}</li>
            ))}
          </ul>
        </section>
        <div className="flex flex-wrap gap-3 pb-16">
          <a
            href={`mailto:${site.email}?subject=${encodeURIComponent(`[지원] ${job.title}`)}`}
            className="btn bg-linear-to-t from-indigo-600 to-indigo-500 text-white"
          >
            지원 메일 보내기
          </a>
          <Link href="/careers#jobs" className="btn bg-gray-800 text-gray-200">
            다른 공고 보기
          </Link>
        </div>
      </div>
    </>
  );
}
