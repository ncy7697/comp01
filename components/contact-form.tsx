"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { contactTypes, type ContactTypeId } from "@/lib/site";
import { products } from "@/lib/content";

export default function ContactForm({
  initialType,
  initialProduct,
}: {
  initialType?: string;
  initialProduct?: string;
}) {
  const router = useRouter();
  const resolvedType = useMemo<ContactTypeId>(() => {
    const match = contactTypes.find((t) => t.query === initialType);
    return match?.id ?? "sales";
  }, [initialType]);

  const [type, setType] = useState<ContactTypeId>(resolvedType);
  const [product, setProduct] = useState(initialProduct ?? "");
  const [deployment, setDeployment] = useState("");
  const [irMeeting, setIrMeeting] = useState(false);
  const [status, setStatus] = useState<"idle" | "loading" | "error">("idle");
  const [error, setError] = useState("");

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("loading");
    setError("");

    const form = new FormData(event.currentTarget);
    const payload = {
      type,
      company: String(form.get("company") || ""),
      name: String(form.get("name") || ""),
      email: String(form.get("email") || ""),
      phone: String(form.get("phone") || ""),
      message: String(form.get("message") || ""),
      product: type === "ir" ? undefined : product || undefined,
      deployment: type === "ir" ? undefined : deployment || undefined,
      irMeeting: type === "ir" ? irMeeting : undefined,
    };

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || "문의 접수에 실패했습니다.");
      }
      router.push("/contact/thanks");
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "문의 접수에 실패했습니다.");
    }
  }

  return (
    <form onSubmit={onSubmit} className="mx-auto max-w-[520px] space-y-5">
      <div>
        <label className="mb-1 block text-sm font-medium text-indigo-200/65">
          문의 유형
        </label>
        <div className="space-y-2">
          {contactTypes.map((item) => (
            <label
              key={item.id}
              className={`flex cursor-pointer items-center gap-3 rounded-xl border px-3 py-3 text-sm ${type === item.id ? "border-indigo-500 bg-indigo-500/10 text-white" : "border-gray-800 bg-gray-900/40 text-indigo-200/70"}`}
            >
              <input
                type="radio"
                name="type"
                value={item.id}
                checked={type === item.id}
                onChange={() => setType(item.id)}
                className="accent-indigo-500"
              />
              {item.label}
            </label>
          ))}
        </div>
      </div>

      <div>
        <label className="mb-1 block text-sm font-medium text-indigo-200/65" htmlFor="company">
          회사명
        </label>
        <input id="company" name="company" required className="form-input w-full" placeholder="회사명" />
      </div>
      <div>
        <label className="mb-1 block text-sm font-medium text-indigo-200/65" htmlFor="name">
          이름
        </label>
        <input id="name" name="name" required className="form-input w-full" placeholder="담당자 이름" />
      </div>
      <div>
        <label className="mb-1 block text-sm font-medium text-indigo-200/65" htmlFor="email">
          이메일
        </label>
        <input id="email" name="email" type="email" required className="form-input w-full" placeholder="work@company.com" />
      </div>
      <div>
        <label className="mb-1 block text-sm font-medium text-indigo-200/65" htmlFor="phone">
          연락처
        </label>
        <input id="phone" name="phone" className="form-input w-full" placeholder="010-0000-0000" />
      </div>

      {type !== "ir" && (
        <>
          <div>
            <label className="mb-1 block text-sm font-medium text-indigo-200/65" htmlFor="product">
              관심 제품
            </label>
            <select
              id="product"
              className="form-select w-full"
              value={product}
              onChange={(e) => setProduct(e.target.value)}
            >
              <option value="">선택</option>
              {products.map((item) => (
                <option key={item.slug} value={item.slug}>
                  {item.name}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-indigo-200/65" htmlFor="deployment">
              희망 배포 방식
            </label>
            <select
              id="deployment"
              className="form-select w-full"
              value={deployment}
              onChange={(e) => setDeployment(e.target.value)}
            >
              <option value="">선택</option>
              <option value="saas">Standard (SaaS)</option>
              <option value="vpc">Enterprise (VPC)</option>
              <option value="onprem">On-Premise</option>
            </select>
          </div>
        </>
      )}

      {type === "ir" && (
        <label className="flex items-center gap-2 text-sm text-indigo-200/70">
          <input
            type="checkbox"
            checked={irMeeting}
            onChange={(e) => setIrMeeting(e.target.checked)}
            className="accent-indigo-500"
          />
          IR 미팅을 희망합니다
        </label>
      )}

      <div>
        <label className="mb-1 block text-sm font-medium text-indigo-200/65" htmlFor="message">
          문의 내용
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          className="form-textarea w-full"
          placeholder="도입 배경, 관심 영역, 일정 등을 적어 주세요."
        />
      </div>

      {status === "error" && (
        <p className="text-sm text-red-400">{error}</p>
      )}

      <button
        type="submit"
        disabled={status === "loading"}
        className="btn w-full bg-linear-to-t from-indigo-600 to-indigo-500 text-white disabled:opacity-60"
      >
        {status === "loading" ? "전송 중..." : "문의 보내기"}
      </button>
      <p className="text-center text-sm text-indigo-200/50">
        문의 유형에 따라 솔루션 아키텍트 또는 IR 담당자가 영업일 기준 24시간 이내에
        회신드립니다.
      </p>
    </form>
  );
}
