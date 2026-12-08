import Link from "next/link";
import { notFound } from "next/navigation";
import PageIllustration from "@/components/page-illustration";
import PageHero from "@/components/ui/page-hero";
import Cta from "@/components/cta";
import { cases, getCase, getProduct } from "@/lib/content";

export function generateStaticParams() {
  return cases.map((item) => ({ slug: item.slug }));
}

export function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  return params.then(({ slug }) => {
    const item = getCase(slug);
    return {
      title: item?.title ?? "도입사례",
      description: item?.summary,
    };
  });
}

export default async function CaseDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = getCase(slug);
  if (!item) notFound();
  const product = getProduct(item.productSlug);

  return (
    <>
      <PageIllustration />
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <PageHero
          eyebrow={`${item.company} · ${item.industry}`}
          title={item.title}
          description={item.summary}
        />

        <div className="mb-10 grid grid-cols-3 gap-3">
          {item.metrics.map((metric) => (
            <div
              key={metric.label}
              className="rounded-2xl border border-gray-800 bg-gray-900/40 p-4 text-center"
            >
              <div className="font-nacelle text-2xl font-semibold text-white">
                {metric.value}
              </div>
              <div className="mt-1 text-sm text-gray-500">{metric.label}</div>
            </div>
          ))}
        </div>

        <div className="grid gap-6 pb-12 md:grid-cols-3">
          <section className="rounded-2xl border border-gray-800 bg-gray-900/40 p-6">
            <h2 className="mb-3 text-lg font-semibold text-gray-100">과제</h2>
            <p className="text-sm text-indigo-200/70">{item.challenge}</p>
            <p className="mt-4 text-xs text-gray-500">Before: {item.before}</p>
          </section>
          <section className="rounded-2xl border border-gray-800 bg-gray-900/40 p-6">
            <h2 className="mb-3 text-lg font-semibold text-gray-100">솔루션</h2>
            <p className="text-sm text-indigo-200/70">{item.solution}</p>
            {product && (
              <Link
                href={`/solutions/${product.slug}`}
                className="mt-4 inline-block text-sm text-indigo-400 hover:text-indigo-300"
              >
                사용 제품: {product.name} →
              </Link>
            )}
          </section>
          <section className="rounded-2xl border border-gray-800 bg-gray-900/40 p-6">
            <h2 className="mb-3 text-lg font-semibold text-gray-100">결과</h2>
            <p className="text-sm text-indigo-200/70">{item.result}</p>
            <p className="mt-4 text-xs text-gray-500">After: {item.after}</p>
          </section>
        </div>

        <div className="pb-16">
          <Link
            href="/contact?type=sales"
            className="btn bg-linear-to-t from-indigo-600 to-indigo-500 text-white"
          >
            유사 도입 문의하기
          </Link>
        </div>
      </div>
      <Cta />
    </>
  );
}
