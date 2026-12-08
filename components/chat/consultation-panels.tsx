import { chatBridge } from "@/lib/products/chat-bridge";

type Message = {
  role: "customer" | "agent" | "system";
  text: string;
};

function ChatPanel({
  title,
  subtitle,
  messages,
  perspective,
  incomingLabel = "상담 담당자",
  outgoingIsAgent = false,
}: {
  title: string;
  subtitle: string;
  messages: readonly Message[];
  perspective: "customer" | "agent";
  incomingLabel?: string;
  /** true면 agent 메시지가 오른쪽(내 메시지) */
  outgoingIsAgent?: boolean;
}) {
  return (
    <aside
      className="overflow-hidden rounded-2xl border border-gray-800 bg-gray-950/80"
      aria-label={title}
    >
      <div className="flex items-center justify-between border-b border-gray-800 px-4 py-3">
        <div>
          <div className="text-sm font-medium text-gray-200">{title}</div>
          <div className="text-xs text-indigo-200/55">{subtitle}</div>
        </div>
        <span className="rounded-full bg-gray-900 px-2.5 py-0.5 text-xs text-indigo-200/60">
          {chatBridge.consultationExamples.label}
        </span>
      </div>
      <div className="space-y-3 p-4 md:p-5" role="log">
        {messages.map((message, index) => {
          if (message.role === "system") {
            return (
              <div
                key={`sys-${index}`}
                className="rounded-lg bg-gray-900/80 px-3 py-2 text-center text-xs text-indigo-200/60"
              >
                {message.text}
              </div>
            );
          }

          const isOutgoing = outgoingIsAgent
            ? message.role === "agent"
            : perspective === "customer"
              ? message.role === "customer"
              : message.role === "agent";

          return (
            <div
              key={`${message.role}-${index}`}
              className={`flex ${isOutgoing ? "justify-end" : "justify-start"}`}
            >
              <div
                className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed ${
                  isOutgoing
                    ? "rounded-br-md bg-indigo-600 text-white"
                    : "rounded-bl-md border border-gray-800 bg-gray-900/80 text-indigo-100/85"
                }`}
              >
                {!isOutgoing && (
                  <div className="mb-1 text-[11px] font-medium text-indigo-300/80">
                    {message.role === "agent" ? incomingLabel : "문의자"}
                  </div>
                )}
                {message.text}
              </div>
            </div>
          );
        })}
      </div>
      <div className="border-t border-gray-800 px-4 py-3 text-center text-xs text-gray-500">
        실제 대화창이 아닙니다. 메시지 전송 없이 읽을 수 있는 소개용 화면입니다.
      </div>
    </aside>
  );
}

/** 공식 스크린샷이 없을 때 쓰는 고객·담당자·사내 상담 예시 */
export default function ConsultationPanels() {
  const { customer, agent, internal } = chatBridge.consultationExamples;

  return (
    <div className="space-y-4">
      <div className="grid gap-4 lg:grid-cols-2">
        <ChatPanel
          title={customer.title}
          subtitle={customer.subtitle}
          messages={customer.messages}
          perspective="customer"
          incomingLabel="상담 담당자"
        />
        <ChatPanel
          title={agent.title}
          subtitle={agent.subtitle}
          messages={agent.messages}
          perspective="agent"
          incomingLabel="고객"
          outgoingIsAgent
        />
      </div>
      <ChatPanel
        title={internal.title}
        subtitle={internal.subtitle}
        messages={internal.messages}
        perspective="agent"
        incomingLabel="영업 담당"
        outgoingIsAgent
      />
    </div>
  );
}
