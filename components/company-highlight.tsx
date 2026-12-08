import Link from "next/link";
import { leadership } from "@/lib/content";

export default function CompanyHighlight() {
  return (
    <section className="relative overflow-hidden">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="rounded-3xl border border-gray-800 bg-gray-900/60 px-6 py-12 md:px-12 md:py-16">
          <div className="mx-auto max-w-3xl text-center">
            <div className="mb-3 text-sm text-indigo-300">Company & IR</div>
            <h2 className="mb-4 font-nacelle text-3xl font-semibold text-gray-100 md:text-4xl">
              연구실의 기술을 넘어, 산업 현장에서 실제로 작동하는 AI
            </h2>
            <p className="mb-8 text-indigo-200/65">
              화려한 데모가 아닌, 실질적인 ROI를 만들어내는 실용적 AI와 타협 없는
              기술 해자를 구축합니다.
            </p>
          </div>
          <div className="mb-8 grid gap-4 md:grid-cols-3">
            {leadership.map((person) => (
              <div
                key={person.name}
                className="rounded-2xl border border-gray-800 bg-gray-950/50 p-5"
              >
                <div className="text-sm text-indigo-300">{person.role}</div>
                <div className="mt-1 font-medium text-gray-100">{person.name}</div>
                <p className="mt-2 text-sm text-indigo-200/65">{person.bio}</p>
              </div>
            ))}
          </div>
          <div className="text-center">
            <Link
              href="/company"
              className="btn bg-linear-to-t from-indigo-600 to-indigo-500 text-white"
            >
              회사소개 및 IR 자세히 보기
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
