"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import SectionHeading from "@/components/ui/section-heading";
import { cases, industries } from "@/lib/content";

export default function CasesHighlight() {
  const [industry, setIndustry] = useState<(typeof industries)[number]>("전체");
  const filtered = useMemo(
    () =>
      industry === "전체"
        ? cases
        : cases.filter((item) => item.industry === industry),
    [industry],
  );

  return (
    <section>
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="border-t py-12 [border-image:linear-gradient(to_right,transparent,--theme(--color-slate-400/.25),transparent)1] md:py-20">
          <SectionHeading
            eyebrow="Case Studies"
            title="도입 전후 수치가 증명하는 ROI"
            description="로고 나열이 아니라, 업무 시간·정확도·대응 속도의 실질 변화를 공개합니다."
          />

          <div className="mb-8 flex flex-wrap justify-center gap-2">
            {industries.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setIndustry(item)}
                className={`rounded-full px-3 py-1.5 text-sm ${industry === item ? "bg-indigo-600 text-white" : "bg-gray-800 text-gray-400"}`}
              >
                {item}
              </button>
            ))}
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {filtered.map((item) => (
              <Link
                key={item.slug}
                href={`/cases/${item.slug}`}
                className="rounded-2xl border border-gray-800 bg-gray-900/40 p-6 transition hover:border-indigo-500/40"
              >
                <div className="mb-2 text-sm text-indigo-300">{item.industry}</div>
                <h3 className="mb-2 font-nacelle text-lg font-semibold text-gray-100">
                  {item.title}
                </h3>
                <p className="mb-4 text-sm text-indigo-200/65">{item.summary}</p>
                <div className="flex gap-3 text-sm">
                  {item.metrics.slice(0, 2).map((metric) => (
                    <div key={metric.label}>
                      <div className="font-semibold text-white">{metric.value}</div>
                      <div className="text-gray-500">{metric.label}</div>
                    </div>
                  ))}
                </div>
              </Link>
            ))}
          </div>

          <div className="mt-8 text-center">
            <Link href="/cases" className="btn bg-gray-800 text-gray-200">
              도입사례 전체 보기
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
