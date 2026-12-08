"use client";

import { useState } from "react";
import Link from "next/link";
import Spotlight from "@/components/spotlight";
import SectionHeading from "@/components/ui/section-heading";
import {
  productCategories,
  products,
  type ProductCategory,
} from "@/lib/content";

export default function ProductCatalog() {
  const [category, setCategory] = useState<ProductCategory>("all");
  const filtered =
    category === "all"
      ? products
      : products.filter((p) => p.category === category);

  return (
    <section>
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="pb-12 md:pb-20">
          <SectionHeading
            eyebrow="Solutions"
            title="귀사의 비즈니스 환경에 최적화된 모듈형 AI 제품군"
            description="클라우드 SaaS부터 폐쇄망(On-Premise) 구축까지, 보안 정책과 인프라 규모에 맞춰 유연하게 도입할 수 있습니다."
          />

          <div className="mb-8 flex justify-center">
            <div className="inline-flex flex-wrap justify-center rounded-[1.25rem] bg-gray-800/40 p-1">
              {productCategories.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setCategory(item.id)}
                  className={`rounded-full px-3 py-2 text-sm ${category === item.id ? "bg-gray-900 text-white" : "text-gray-400 hover:text-gray-200"}`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          <Spotlight className="group mx-auto grid max-w-sm items-start gap-6 lg:max-w-none lg:grid-cols-3">
            {filtered.map((product) => (
              <Link
                key={product.slug}
                href={`/solutions/${product.slug}`}
                className="group/card relative h-full overflow-hidden rounded-2xl bg-gray-800 p-px before:pointer-events-none before:absolute before:-left-40 before:-top-40 before:z-10 before:h-80 before:w-80 before:translate-x-[var(--mouse-x)] before:translate-y-[var(--mouse-y)] before:rounded-full before:bg-indigo-500/80 before:opacity-0 before:blur-3xl before:transition-opacity before:duration-500 after:pointer-events-none after:absolute after:-left-48 after:-top-48 after:z-30 after:h-64 after:w-64 after:translate-x-[var(--mouse-x)] after:translate-y-[var(--mouse-y)] after:rounded-full after:bg-indigo-500 after:opacity-0 after:blur-3xl after:transition-opacity after:duration-500 hover:after:opacity-20 group-hover:before:opacity-100"
              >
                <div className="relative z-20 h-full overflow-hidden rounded-[inherit] bg-gray-950 p-6 after:absolute after:inset-0 after:bg-linear-to-br after:from-gray-900/50 after:via-gray-800/25 after:to-gray-900/50">
                  <h3 className="relative mb-2 font-nacelle text-lg font-semibold text-gray-200">
                    {product.name}
                  </h3>
                  <p className="relative mb-4 text-sm text-indigo-200/65">
                    {product.summary}
                  </p>
                  <ul className="relative space-y-1 text-sm text-gray-400">
                    {product.highlights.map((item) => (
                      <li key={item}>· {item}</li>
                    ))}
                  </ul>
                </div>
              </Link>
            ))}
          </Spotlight>

          <div className="mt-10 text-center">
            <Link
              href="/resources/downloads"
              className="btn bg-linear-to-b from-gray-800 to-gray-800/60 text-gray-300"
            >
              전체 제품 카탈로그(PDF) 다운로드
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
