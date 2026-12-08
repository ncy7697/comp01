import Link from "next/link";
import { notFound } from "next/navigation";
import PageIllustration from "@/components/page-illustration";
import PageHero from "@/components/ui/page-hero";
import Cta from "@/components/cta";
import { getProduct, products, techFaqs } from "@/lib/content";

export function generateStaticParams() {
  // /solutions/chat, /solutions/chatbot 은 전용 상세 페이지가 담당
  return products
    .filter((product) => product.slug !== "chatbot" && product.slug !== "chat")
    .map((product) => ({ slug: product.slug }));
}

export function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  return params.then(({ slug }) => {
    const product = getProduct(slug);
    return {
      title: product?.name ?? "솔루션",
      description: product?.summary,
    };
  });
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  return (
    <>
      <PageIllustration />
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <PageHero
          eyebrow="Product"
          title={product.name}
          description={product.summary}
        />

        <div className="grid gap-8 pb-16 md:grid-cols-2">
          <section className="rounded-2xl border border-gray-800 bg-gray-900/40 p-6">
            <h2 className="mb-3 text-lg font-semibold text-gray-100">해결하는 문제</h2>
            <p className="text-indigo-200/70">{product.problem}</p>
          </section>
          <section className="rounded-2xl border border-gray-800 bg-gray-900/40 p-6">
            <h2 className="mb-3 text-lg font-semibold text-gray-100">핵심 기능</h2>
            <ul className="space-y-2 text-indigo-200/70">
              {product.features.map((item) => (
                <li key={item}>· {item}</li>
              ))}
            </ul>
          </section>
          <section className="rounded-2xl border border-gray-800 bg-gray-900/40 p-6">
            <h2 className="mb-3 text-lg font-semibold text-gray-100">연동</h2>
            <ul className="space-y-2 text-indigo-200/70">
              {product.integrations.map((item) => (
                <li key={item}>· {item}</li>
              ))}
            </ul>
          </section>
          <section className="rounded-2xl border border-gray-800 bg-gray-900/40 p-6">
            <h2 className="mb-3 text-lg font-semibold text-gray-100">보안 하이라이트</h2>
            <ul className="space-y-2 text-indigo-200/70">
              {product.highlights.map((item) => (
                <li key={item}>· {item}</li>
              ))}
              <li>· 배포 환경별 데이터 격리 지원</li>
            </ul>
          </section>
        </div>

        <section className="border-t border-gray-800 py-12">
          <h2 className="mb-4 text-xl font-semibold text-gray-100">FAQ</h2>
          <div className="space-y-3">
            {techFaqs.slice(0, 2).map((faq) => (
              <details
                key={faq.q}
                className="rounded-xl border border-gray-800 bg-gray-900/40 p-4"
              >
                <summary className="cursor-pointer text-gray-200">{faq.q}</summary>
                <p className="mt-2 text-sm text-indigo-200/65">{faq.a}</p>
              </details>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href={`/contact?type=demo&product=${product.slug}`}
              className="btn bg-linear-to-t from-indigo-600 to-indigo-500 text-white"
            >
              데모·PoC 신청
            </Link>
            <Link href="/solutions" className="btn bg-gray-800 text-gray-200">
              전체 솔루션
            </Link>
          </div>
        </section>
      </div>
      <Cta />
    </>
  );
}
