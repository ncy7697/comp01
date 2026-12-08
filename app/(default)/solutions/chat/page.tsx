import Link from "next/link";
import type { Metadata } from "next";
import Image from "next/image";
import PageIllustration from "@/components/page-illustration";
import ConsultationPanels from "@/components/chat/consultation-panels";
import SectionHeading from "@/components/ui/section-heading";
import { chatBridge } from "@/lib/products/chat-bridge";

export const metadata: Metadata = {
  title: chatBridge.seo.title,
  description: chatBridge.seo.description,
};

export default function ChatBridgePage() {
  const {
    hero,
    cta,
    useCases,
    internalUseCases,
    otherUseCases,
    apiCustomization,
    vsMessenger,
    closing,
    name,
    categoryLabel,
    screenshots,
  } = chatBridge;
  const hasOfficialShots = Boolean(screenshots.customer && screenshots.agent);

  return (
    <>
      <PageIllustration />

      {/* 1. 첫 화면 */}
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
                {hasOfficialShots ? (
                  <div className="overflow-hidden rounded-2xl border border-gray-800">
                    <Image
                      src={screenshots.customer!}
                      alt={`${name} 고객용 화면`}
                      width={1104}
                      height={720}
                      className="h-auto w-full"
                    />
                  </div>
                ) : (
                  <aside
                    className="overflow-hidden rounded-2xl border border-gray-800 bg-gray-950/80"
                    aria-label="상담 예시 미리보기"
                  >
                    <div className="flex items-center justify-between border-b border-gray-800 px-4 py-3">
                      <span className="text-sm font-medium text-gray-200">
                        상담 예시 · 고객용 화면
                      </span>
                      <span className="rounded-full bg-gray-900 px-2.5 py-0.5 text-xs text-indigo-200/60">
                        미리보기
                      </span>
                    </div>
                    <div className="space-y-3 p-4 md:p-5">
                      {chatBridge.consultationExamples.customer.messages.map(
                        (message, index) => {
                          const isCustomer = message.role === "customer";
                          return (
                            <div
                              key={`hero-${index}`}
                              className={`flex ${isCustomer ? "justify-end" : "justify-start"}`}
                            >
                              <div
                                className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed ${
                                  isCustomer
                                    ? "rounded-br-md bg-indigo-600 text-white"
                                    : "rounded-bl-md border border-gray-800 bg-gray-900/80 text-indigo-100/85"
                                }`}
                              >
                                {message.text}
                              </div>
                            </div>
                          );
                        },
                      )}
                    </div>
                    <div className="border-t border-gray-800 px-4 py-3 text-center text-xs text-gray-500">
                      소개용 화면 · 메시지 전송 없음
                    </div>
                  </aside>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. 고객 접점 활용 */}
      <section className="relative">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="border-t py-12 [border-image:linear-gradient(to_right,transparent,--theme(--color-slate-400/.25),transparent)1] md:py-20">
            <SectionHeading
              eyebrow="Customer Chat"
              title="고객과의 채팅, 이런 화면에 적용합니다"
              description="방문자가 제품을 보는 바로 그 자리에서 대화를 시작하고, 담당자가 안내를 이어갑니다."
            />
            <div className="grid gap-4 md:grid-cols-3">
              {useCases.map((item) => (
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

      {/* 2-1. 사내 채팅 */}
      <section className="relative">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="border-t py-12 [border-image:linear-gradient(to_right,transparent,--theme(--color-slate-400/.25),transparent)1] md:py-20">
            <SectionHeading
              eyebrow="Internal Chat"
              title="회사 내부에서도 같은 대화 흐름을 씁니다"
              description="고객 응대뿐 아니라 부서 간 문의, 현장 확인, 사내 지원 창구처럼 내부 업무 대화에도 활용할 수 있습니다."
            />
            <div className="grid gap-4 md:grid-cols-3">
              {internalUseCases.map((item) => (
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

      {/* 2-2. 기타 활용 */}
      <section className="relative">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="border-t py-12 [border-image:linear-gradient(to_right,transparent,--theme(--color-slate-400/.25),transparent)1] md:py-20">
            <SectionHeading
              eyebrow="More Ways"
              title="그 밖의 활용 장면"
              description="파트너 포털, 회원 화면, 캠페인 페이지처럼 질문이 생기는 접점에도 채팅을 둘 수 있습니다."
            />
            <div className="grid gap-4 md:grid-cols-3">
              {otherUseCases.map((item) => (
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

      {/* 3. 제품 화면 / 상담 예시 */}
      <section className="relative">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="border-t py-12 [border-image:linear-gradient(to_right,transparent,--theme(--color-slate-400/.25),transparent)1] md:py-20">
            <SectionHeading
              eyebrow="Product View"
              title="고객 상담과 사내 업무 대화 예시"
              description={
                hasOfficialShots
                  ? "고객용 화면과 상담 담당자 화면입니다."
                  : "고객·담당자 화면과 사내 업무 채팅 예시를 함께 보여 드립니다. 메시지 전송 없이 읽을 수 있습니다."
              }
            />
            {hasOfficialShots ? (
              <div className="grid gap-4 lg:grid-cols-2">
                <div className="overflow-hidden rounded-2xl border border-gray-800">
                  <Image
                    src={screenshots.customer!}
                    alt={`${name} 고객용 화면`}
                    width={960}
                    height={720}
                    className="h-auto w-full"
                  />
                </div>
                <div className="overflow-hidden rounded-2xl border border-gray-800">
                  <Image
                    src={screenshots.agent!}
                    alt={`${name} 상담 담당자 화면`}
                    width={960}
                    height={720}
                    className="h-auto w-full"
                  />
                </div>
              </div>
            ) : (
              <ConsultationPanels />
            )}
          </div>
        </div>
      </section>

      {/* API · UI 커스터마이징 */}
      <section className="relative">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="border-t py-12 [border-image:linear-gradient(to_right,transparent,--theme(--color-slate-400/.25),transparent)1] md:py-20">
            <SectionHeading
              eyebrow={apiCustomization.eyebrow}
              title={apiCustomization.title}
              description={apiCustomization.description}
            />
            <div className="mb-8 overflow-x-auto rounded-2xl border border-gray-800 bg-gray-950/60 p-4 md:p-6">
              <ol className="flex min-w-[36rem] items-center justify-between gap-2 md:min-w-0">
                {apiCustomization.flow.map((step, index) => (
                  <li key={step} className="flex flex-1 items-center gap-2">
                    <div className="w-full rounded-xl border border-indigo-500/30 bg-indigo-500/10 px-3 py-3 text-center">
                      <div className="text-[11px] text-indigo-300">
                        {String(index + 1).padStart(2, "0")}
                      </div>
                      <div className="mt-1 text-sm font-medium text-gray-100">
                        {step}
                      </div>
                    </div>
                    {index < apiCustomization.flow.length - 1 && (
                      <span className="hidden shrink-0 text-indigo-400/70 sm:inline" aria-hidden>
                        →
                      </span>
                    )}
                  </li>
                ))}
              </ol>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              {apiCustomization.points.map((item) => (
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

      {/* 메신저형 서비스 대비 장점 */}
      <section className="relative">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="border-t py-12 [border-image:linear-gradient(to_right,transparent,--theme(--color-slate-400/.25),transparent)1] md:py-20">
            <SectionHeading
              eyebrow={vsMessenger.eyebrow}
              title={vsMessenger.title}
              description={vsMessenger.description}
            />
            <div className="space-y-4">
              {vsMessenger.advantages.map((item, index) => (
                <article
                  key={item.title}
                  className="rounded-2xl border border-gray-800 bg-gray-900/40 p-5 md:p-6"
                >
                  <div className="flex flex-col gap-3 md:flex-row md:gap-5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-500/15 text-sm font-semibold text-indigo-300">
                      {String(index + 1).padStart(2, "0")}
                    </div>
                    <div>
                      <h3 className="mb-2 font-nacelle text-lg font-semibold text-gray-100">
                        {item.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-indigo-200/65 md:text-base">
                        {item.detail}
                      </p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 도입 문의 */}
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
