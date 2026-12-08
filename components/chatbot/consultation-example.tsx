import { irisChatbot } from "@/lib/products/iris-chatbot";

/** 읽기 전용 상담 예시 — 입력창 없음 (실제 챗봇으로 오해되지 않도록) */
export default function ConsultationExample({
  className = "",
}: {
  className?: string;
}) {
  const { label, messages } = irisChatbot.consultationExample;

  return (
    <aside
      className={`relative overflow-hidden rounded-2xl border border-gray-800 bg-gray-950/80 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.04)] ${className}`}
      aria-label={label}
    >
      <div className="flex items-center justify-between border-b border-gray-800 px-4 py-3">
        <div className="flex items-center gap-2">
          <span className="inline-flex h-2.5 w-2.5 rounded-full bg-indigo-400" aria-hidden />
          <span className="text-sm font-medium text-gray-200">{label}</span>
        </div>
        <span className="rounded-full bg-gray-900 px-2.5 py-0.5 text-xs text-indigo-200/60">
          미리보기
        </span>
      </div>
      <div className="space-y-3 p-4 md:p-5" role="log" aria-live="polite">
        {messages.map((message, index) => {
          const isUser = message.role === "user";
          return (
            <div
              key={`${message.role}-${index}`}
              className={`flex ${isUser ? "justify-end" : "justify-start"}`}
            >
              <div
                className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed ${
                  isUser
                    ? "rounded-br-md bg-indigo-600 text-white"
                    : "rounded-bl-md border border-gray-800 bg-gray-900/80 text-indigo-100/85"
                }`}
              >
                {!isUser && (
                  <div className="mb-1 text-[11px] font-medium text-indigo-300/80">
                    {irisChatbot.name}
                  </div>
                )}
                {message.text}
              </div>
            </div>
          );
        })}
      </div>
      <div className="border-t border-gray-800 px-4 py-3 text-center text-xs text-gray-500">
        실제 대화창이 아닙니다. 상담 흐름 예시입니다.
      </div>
    </aside>
  );
}
