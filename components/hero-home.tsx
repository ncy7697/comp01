import Link from "next/link";
import Image from "next/image";
// 기존 썸네일 보관: @/public/images/hero-image-01.jpg
import HeroImage from "@/public/images/hero-al-ai-soft.jpg";
import SecondaryIllustration from "@/public/images/secondary-illustration.svg";

export default function HeroHome() {
  return (
    <section>
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="py-12 md:py-20">
          <div className="pb-12 text-center md:pb-20">
            <h1
              className="animate-[gradient_6s_linear_infinite] bg-[linear-gradient(to_right,var(--color-gray-200),var(--color-indigo-200),var(--color-gray-50),var(--color-indigo-300),var(--color-gray-200))] bg-[length:200%_auto] bg-clip-text pb-5 font-nacelle text-4xl font-semibold text-transparent md:text-5xl"
              data-aos="fade-up"
            >
              비즈니스의 복잡한 데이터,
              <br />
              가장 신뢰할 수 있는 엔터프라이즈 AI로 해결합니다
            </h1>
            <div className="mx-auto max-w-3xl">
              <p
                className="mb-8 text-xl text-indigo-200/65"
                data-aos="fade-up"
                data-aos-delay={200}
              >
                자체 개발한 도메인 특화·경량화 AI 엔진으로 기업의 업무 효율을
                극대화하고, 안전하게 확장 가능한 디지털 전환을 지원합니다.
              </p>
              <div className="mx-auto max-w-xs sm:flex sm:max-w-none sm:justify-center">
                <div data-aos="fade-up" data-aos-delay={400}>
                  <Link
                    className="btn group mb-4 w-full bg-linear-to-t from-indigo-600 to-indigo-500 bg-[length:100%_100%] bg-[bottom] text-white shadow-[inset_0px_1px_0px_0px_--theme(--color-white/.16)] hover:bg-[length:100%_150%] sm:mb-0 sm:w-auto"
                    href="/solutions"
                  >
                    <span className="relative inline-flex items-center">
                      솔루션 카탈로그 보기
                      <span className="ml-1 tracking-normal text-white/50 transition-transform group-hover:translate-x-0.5">
                        -&gt;
                      </span>
                    </span>
                  </Link>
                </div>
                <div data-aos="fade-up" data-aos-delay={600}>
                  <Link
                    className="btn relative w-full bg-linear-to-b from-gray-800 to-gray-800/60 bg-[length:100%_100%] bg-[bottom] text-gray-300 before:pointer-events-none before:absolute before:inset-0 before:rounded-[inherit] before:border before:border-transparent before:[background:linear-gradient(to_right,var(--color-gray-800),var(--color-gray-700),var(--color-gray-800))_border-box] before:[mask-composite:exclude_!important] before:[mask:linear-gradient(white_0_0)_padding-box,_linear-gradient(white_0_0)] hover:bg-[length:100%_150%] sm:ml-4 sm:w-auto"
                    href="/contact"
                  >
                    도입 및 IR 문의
                  </Link>
                </div>
              </div>
            </div>
          </div>

          <div className="relative" data-aos="fade-up" data-aos-delay={200}>
            <div
              className="pointer-events-none absolute bottom-8 left-1/2 -z-10 -ml-28 -translate-x-1/2 translate-y-1/2"
              aria-hidden="true"
            >
              <Image
                className="md:max-w-none"
                src={SecondaryIllustration}
                width={1165}
                height={1012}
                alt=""
              />
            </div>
            <figure className="relative overflow-hidden rounded-2xl before:absolute before:inset-0 before:-z-10 before:bg-linear-to-br before:from-gray-900 before:via-indigo-500/20 before:to-gray-900">
              <Image
                className="opacity-80"
                src={HeroImage}
                width={1104}
                height={576}
                priority
                alt="AL AI Soft — Attentive Listening"
              />
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
