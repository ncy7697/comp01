import Link from "next/link";
import type { Metadata } from "next";
import PageIllustration from "@/components/page-illustration";
import ConsultationExample from "@/components/chatbot/consultation-example";
import {
  CustomizationLayersDiagram,
  InquiryFlowDiagram,
  ProcessTimelineDiagram,
  UseCaseMapDiagram,
} from "@/components/chatbot/diagrams";
import SectionHeading from "@/components/ui/section-heading";
import { irisChatbot } from "@/lib/products/iris-chatbot";

export const metadata: Metadata = {
  title: irisChatbot.seo.title,
  description: irisChatbot.seo.description,
};

export default function IrisChatbotPage() {
  const {
    hero,
    cta,
    capabilities,
    useCases,
    customization,
    industryFits,
    customizationProcess,
    closing,
    name,
    categoryLabel,
  } = irisChatbot;

  return (
    <>
      <PageIllustration />

      {/* 1. 히어로 */}
      <section className="relative">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="py-12 md:py-20">
            <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-12">
              <div className="order-1 text-center lg:text-left">
                <div className="mb-3 text-sm font-medium text-indigo-300/90">
                  {categoryLabel} · {name}
                </div>
                <h1
                  className="animate-[gradient_6s_linear_infinite] bg-[linear-gradient(to_right,var(--color-gray-200),var(--color-indigo-200),var(--color-gray-50),var(--color-indigo-300),var(--color-gray-200))] bg-[length:200%_auto] bg-clip-text pb-5 font-nacelle text-3xl font-semibold text-transparent md:text-4xl lg:text-[2.5rem] lg:leading-tight"
                  data-aos="fade-up"
                >
                  {hero.title}
                </h1>
                <p
                  className="mb-8 text-lg text-indigo-200/65"
                  data-aos="fade-up"
                  data-aos-delay={150}
                >
                  {hero.description}
                </p>
                <div
                  className="mx-auto flex max-w-md flex-col gap-3 sm:max-w-none sm:flex-row sm:justify-center lg:mx-0 lg:justify-start"
                  data-aos="fade-up"
                  data-aos-delay={250}
                >
                  <Link
                    href={cta.primary.href}
                    className="btn group w-full bg-linear-to-t from-indigo-600 to-indigo-500 bg-[length:100%_100%] bg-[bottom] text-white shadow-[inset_0px_1px_0px_0px_--theme(--color-white/.16)] hover:bg-[length:100%_150%] sm:w-auto"
                  >
                    <span className="relative inline-flex items-center">
                      {cta.primary.label}
                      <span className="ml-1 tracking-normal text-white/50 transition-transform group-hover:translate-x-0.5">
                        -&gt;
                      </span>
                    </span>
                  </Link>
                  <Link
                    href={cta.secondary.href}
                    className="btn relative w-full bg-linear-to-b from-gray-800 to-gray-800/60 bg-[length:100%_100%] bg-[bottom] text-gray-300 before:pointer-events-none before:absolute before:inset-0 before:rounded-[inherit] before:border before:border-transparent before:[background:linear-gradient(to_right,var(--color-gray-800),var(--color-gray-700),var(--color-gray-800))_border-box] before:[mask-composite:exclude_!important] before:[mask:linear-gradient(white_0_0)_padding-box,_linear-gradient(white_0_0)] hover:bg-[length:100%_150%] sm:w-auto"
                  >
                    {cta.secondary.label}
                  </Link>
                </div>
              </div>

              <div className="order-2" data-aos="fade-up" data-aos-delay={200}>
                <ConsultationExample />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 핵심 역할 */}
      <section className="relative">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="border-t py-12 [border-image:linear-gradient(to_right,transparent,--theme(--color-slate-400/.25),transparent)1] md:py-20">
            <SectionHeading
              eyebrow="Capabilities"
              title="아이리스가 맡는 역할"
              description="단순 자동응답이 아니라, 안내할 질문과 상담으로 넘길 질문을 구분해 고객 접점을 정리합니다."
            />
            <div className="mb-8">
              <InquiryFlowDiagram />
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {capabilities.map((item) => (
                <article
                  key={item.title}
                  className="rounded-2xl border border-gray-800 bg-gray-900/40 p-6"
                >
                  <h3 className="mb-2 font-nacelle text-lg font-semibold text-gray-100">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-indigo-200/65">
                    {item.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 활용 사례 */}
      <section className="relative">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="border-t py-12 [border-image:linear-gradient(to_right,transparent,--theme(--color-slate-400/.25),transparent)1] md:py-20">
            <SectionHeading
              eyebrow="Use Cases"
              title="이런 상황에 활용할 수 있습니다"
              description="반복 문의 응대부터 담당자 상담 연결까지, 고객 접점의 안내 흐름을 구성합니다."
            />
            <UseCaseMapDiagram />
            <div className="grid gap-4 sm:grid-cols-2">
              {useCases.map((item) => (
                <article
                  key={item.title}
                  className="rounded-2xl border border-gray-800 bg-gray-900/40 p-6"
                >
                  <h3 className="mb-2 font-nacelle text-lg font-semibold text-gray-100">
                    {item.title}
                  </h3>
                  <p className="mb-4 text-sm leading-relaxed text-indigo-200/65">
                    {item.description}
                  </p>
                  <ul className="space-y-1.5 text-sm text-gray-400">
                    {item.examples.map((example) => (
                      <li key={example} className="flex gap-2">
                        <span className="text-indigo-400" aria-hidden>
                          ·
                        </span>
                        <span>{example}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 회사별 커스터마이징 */}
      <section className="relative">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="border-t py-12 [border-image:linear-gradient(to_right,transparent,--theme(--color-slate-400/.25),transparent)1] md:py-20">
            <SectionHeading
              eyebrow={customization.eyebrow}
              title={customization.title}
              description={customization.description}
            />
            <CustomizationLayersDiagram />
            <div className="grid gap-4 lg:grid-cols-2">
              {customization.items.map((item) => (
                <article
                  key={item.title}
                  className="rounded-2xl border border-gray-800 bg-gray-900/40 p-6 md:p-7"
                >
                  <h3 className="mb-2 font-nacelle text-xl font-semibold text-gray-100">
                    {item.title}
                  </h3>
                  <p className="mb-4 text-sm leading-relaxed text-indigo-200/65">
                    {item.description}
                  </p>
                  <ul className="space-y-2 text-sm text-gray-300">
                    {item.points.map((point) => (
                      <li key={point} className="flex gap-2">
                        <span
                          className="mt-1 inline-flex h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-400"
                          aria-hidden
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 업종·조직별 맞춤 */}
      <section className="relative">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="border-t py-12 [border-image:linear-gradient(to_right,transparent,--theme(--color-slate-400/.25),transparent)1] md:py-20">
            <SectionHeading
              eyebrow={industryFits.eyebrow}
              title={industryFits.title}
              description={industryFits.description}
            />
            <div className="grid gap-4 md:grid-cols-2">
              {industryFits.items.map((item) => (
                <article
                  key={item.title}
                  className="rounded-2xl border border-gray-800 bg-linear-to-br from-gray-900/60 via-gray-900/30 to-gray-950 p-6"
                >
                  <h3 className="mb-2 font-nacelle text-lg font-semibold text-gray-100">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-indigo-200/65">
                    {item.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 맞춤 구성 절차 */}
      <section className="relative">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="border-t py-12 [border-image:linear-gradient(to_right,transparent,--theme(--color-slate-400/.25),transparent)1] md:py-20">
            <SectionHeading
              eyebrow={customizationProcess.eyebrow}
              title={customizationProcess.title}
              description={customizationProcess.description}
            />
            <ProcessTimelineDiagram />
            <ol className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
              {customizationProcess.steps.map((item) => (
                <li
                  key={item.step}
                  className="rounded-2xl border border-gray-800 bg-gray-900/40 p-5"
                >
                  <div className="mb-3 text-sm font-medium text-indigo-300">
                    Step {item.step}
                  </div>
                  <h3 className="mb-2 font-nacelle text-lg font-semibold text-gray-100">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-indigo-200/65">
                    {item.description}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* 도입 상담 */}
      <section className="relative overflow-hidden">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="bg-linear-to-r from-transparent via-gray-800/50 py-12 md:py-20">
            <div className="mx-auto max-w-3xl text-center">
              <h2
                className="animate-[gradient_6s_linear_infinite] bg-[linear-gradient(to_right,var(--color-gray-200),var(--color-indigo-200),var(--color-gray-50),var(--color-indigo-300),var(--color-gray-200))] bg-[length:200%_auto] bg-clip-text pb-4 font-nacelle text-3xl font-semibold text-transparent md:text-4xl"
                data-aos="fade-up"
              >
                {closing.title}
              </h2>
              <p
                className="mb-8 text-lg text-indigo-200/65"
                data-aos="fade-up"
                data-aos-delay={100}
              >
                {closing.description}
              </p>
              <div data-aos="fade-up" data-aos-delay={200}>
                <Link
                  href={cta.closing.href}
                  className="btn group bg-linear-to-t from-indigo-600 to-indigo-500 bg-[length:100%_100%] bg-[bottom] text-white shadow-[inset_0px_1px_0px_0px_--theme(--color-white/.16)] hover:bg-[length:100%_150%]"
                >
                  <span className="relative inline-flex items-center">
                    {cta.closing.label}
                    <span className="ml-1 tracking-normal text-white/50 transition-transform group-hover:translate-x-0.5">
                      -&gt;
                    </span>
                  </span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
