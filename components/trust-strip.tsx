"use client";

import { useState } from "react";
import { clientLogos, investorLogos, kpis } from "@/lib/content";

export default function TrustStrip() {
  const [tab, setTab] = useState<"clients" | "investors">("clients");
  const logos = tab === "clients" ? clientLogos : investorLogos;

  return (
    <section className="mx-auto max-w-6xl px-4 sm:px-6">
      <div className="border-t py-12 [border-image:linear-gradient(to_right,transparent,--theme(--color-slate-400/.25),transparent)1] md:py-16">
        <p className="mb-8 text-center text-sm text-indigo-200/70">
          이미 <span className="text-gray-200">30+</span>개의 선도 기업과{" "}
          <span className="text-gray-200">5+</span>개 기관이 선택한 검증된 AI 기술
        </p>
        <div className="mb-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {kpis.map((kpi) => (
            <div
              key={kpi.label}
              className="rounded-2xl bg-linear-to-br from-gray-900/50 via-gray-800/25 to-gray-900/50 p-4 text-center before:pointer-events-none before:absolute before:inset-0 before:rounded-[inherit] relative before:border before:border-transparent before:[background:linear-gradient(to_right,var(--color-gray-800),var(--color-gray-700),var(--color-gray-800))_border-box] before:[mask-composite:exclude_!important] before:[mask:linear-gradient(white_0_0)_padding-box,_linear-gradient(white_0_0)]"
            >
              <div className="font-nacelle text-2xl font-semibold text-gray-100">
                {kpi.value}
              </div>
              <div className="mt-1 text-sm text-indigo-200/65">{kpi.label}</div>
            </div>
          ))}
        </div>

        <div className="mb-6 flex justify-center">
          <div className="inline-flex rounded-[1.25rem] bg-gray-800/40 p-1">
            <button
              type="button"
              className={`rounded-full px-4 py-2 text-sm ${tab === "clients" ? "bg-gray-900 text-white" : "text-gray-400"}`}
              onClick={() => setTab("clients")}
            >
              도입 고객사
            </button>
            <button
              type="button"
              className={`rounded-full px-4 py-2 text-sm ${tab === "investors" ? "bg-gray-900 text-white" : "text-gray-400"}`}
              onClick={() => setTab("investors")}
            >
              투자사·협력기관
            </button>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-6">
          {logos.map((name) => (
            <div
              key={name}
              className="flex h-14 items-center justify-center rounded-xl border border-gray-800 bg-gray-900/40 px-3 text-center text-sm text-indigo-200/70"
            >
              {name}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
