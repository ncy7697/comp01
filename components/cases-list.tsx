"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { cases, industries } from "@/lib/content";

export default function CasesList() {
  const [industry, setIndustry] = useState<(typeof industries)[number]>("전체");
  const filtered = useMemo(
    () =>
      industry === "전체"
        ? cases
        : cases.filter((item) => item.industry === industry),
    [industry],
  );

  return (
    <>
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
      <div className="grid gap-6 pb-16 md:grid-cols-3">
        {filtered.map((item) => (
          <Link
            key={item.slug}
            href={`/cases/${item.slug}`}
            className="rounded-2xl border border-gray-800 bg-gray-900/40 p-6 transition hover:border-indigo-500/40"
          >
            <div className="mb-2 text-sm text-indigo-300">
              {item.company} · {item.industry}
            </div>
            <h2 className="mb-3 text-lg font-semibold text-gray-100">
              {item.title}
            </h2>
            <p className="mb-4 text-sm text-indigo-200/65">{item.summary}</p>
            <div className="grid grid-cols-3 gap-2 text-center text-xs">
              {item.metrics.map((metric) => (
                <div key={metric.label} className="rounded-lg bg-gray-950/60 p-2">
                  <div className="font-semibold text-white">{metric.value}</div>
                  <div className="text-gray-500">{metric.label}</div>
                </div>
              ))}
            </div>
          </Link>
        ))}
      </div>
    </>
  );
}
