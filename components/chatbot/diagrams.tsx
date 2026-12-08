import type { ReactNode } from "react";

/** 아이리스 페이지용 구성도·프로세스 시각 (제품 스크린샷 아님) */

function DiagramFrame({
  title,
  children,
  className = "",
}: {
  title: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <figure
      className={`overflow-hidden rounded-2xl border border-gray-800 bg-gray-950/70 ${className}`}
      aria-label={title}
    >
      <div className="flex items-center justify-between border-b border-gray-800 px-4 py-3">
        <figcaption className="text-sm font-medium text-gray-200">{title}</figcaption>
        <span className="rounded-full bg-gray-900 px-2.5 py-0.5 text-xs text-indigo-200/60">
          구성도
        </span>
      </div>
      <div className="p-4 md:p-6">{children}</div>
    </figure>
  );
}

function Node({
  label,
  sub,
  accent = false,
}: {
  label: string;
  sub?: string;
  accent?: boolean;
}) {
  return (
    <div
      className={`min-w-0 rounded-xl border px-3 py-3 text-center ${
        accent
          ? "border-indigo-500/50 bg-indigo-500/10"
          : "border-gray-800 bg-gray-900/70"
      }`}
    >
      <div className={`text-sm font-medium ${accent ? "text-indigo-200" : "text-gray-100"}`}>
        {label}
      </div>
      {sub && <div className="mt-1 text-xs text-indigo-200/55">{sub}</div>}
    </div>
  );
}

function Arrow({ horizontal = false }: { horizontal?: boolean }) {
  if (horizontal) {
    return (
      <div className="flex items-center justify-center px-1 text-indigo-400/70" aria-hidden>
        <svg width="28" height="12" viewBox="0 0 28 12" fill="none">
          <path d="M0 6h24" stroke="currentColor" strokeWidth="1.5" />
          <path d="M20 1l6 5-6 5" stroke="currentColor" strokeWidth="1.5" fill="none" />
        </svg>
      </div>
    );
  }
  return (
    <div className="flex justify-center py-1 text-indigo-400/70" aria-hidden>
      <svg width="12" height="24" viewBox="0 0 12 24" fill="none">
        <path d="M6 0v18" stroke="currentColor" strokeWidth="1.5" />
        <path d="M1 14l5 8 5-8" stroke="currentColor" strokeWidth="1.5" fill="none" />
      </svg>
    </div>
  );
}

/** 문의 → 의도 분류 → 자동안내 / 담당자 연결 */
export function InquiryFlowDiagram() {
  return (
    <DiagramFrame title="문의 응대 흐름">
      <div className="mx-auto max-w-3xl">
        <Node label="고객 문의 유입" sub="홈페이지 · 고객센터 · 제품 페이지" />
        <Arrow />
        <Node label="아이리스 의도 분류" sub="안내 가능 / 상담 필요 구분" accent />
        <Arrow />
        <div className="grid gap-3 sm:grid-cols-2">
          <div className="rounded-xl border border-gray-800 bg-gray-900/40 p-3">
            <Node label="자동 안내" sub="FAQ · 제품·절차 설명" />
            <div className="mt-2 text-center text-xs text-gray-500">즉시 답변 종료</div>
          </div>
          <div className="rounded-xl border border-indigo-500/30 bg-indigo-500/5 p-3">
            <Node label="담당자 연결" sub="데모 · 견적 · 기술지원" accent />
            <div className="mt-2 text-center text-xs text-indigo-300/70">문의 경로 안내</div>
          </div>
        </div>
      </div>
      {/* SVG accent strip */}
      <svg className="mt-6 h-16 w-full text-indigo-500/20" viewBox="0 0 640 64" fill="none" aria-hidden>
        <rect x="8" y="20" width="120" height="24" rx="6" stroke="currentColor" />
        <path d="M128 32h40" stroke="currentColor" strokeWidth="1.5" />
        <rect x="168" y="14" width="140" height="36" rx="8" stroke="currentColor" strokeWidth="1.5" />
        <path d="M308 32h36" stroke="currentColor" strokeWidth="1.5" />
        <rect x="344" y="20" width="120" height="24" rx="6" stroke="currentColor" />
        <path d="M464 32h36" stroke="currentColor" strokeWidth="1.5" />
        <rect x="500" y="20" width="120" height="24" rx="6" stroke="currentColor" />
      </svg>
    </DiagramFrame>
  );
}

/** 회사별 맞춤 레이어 */
export function CustomizationLayersDiagram() {
  const layers = [
    { title: "브랜드·말투", desc: "이름 · 인사 · 톤" },
    { title: "자사 지식", desc: "FAQ · 상품 · 정책" },
    { title: "상담 넘김 규칙", desc: "자동 / 담당 기준" },
    { title: "채널·배치", desc: "노출 위치 · 추천 질문" },
  ];

  return (
    <DiagramFrame title="회사별 맞춤 구성 레이어" className="mb-8">
      <div className="grid items-center gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="space-y-2">
          {layers.map((layer, index) => (
            <div
              key={layer.title}
              className="flex items-center gap-3 rounded-xl border border-gray-800 bg-gray-900/60 px-4 py-3"
              style={{ marginLeft: `${index * 12}px` }}
            >
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-indigo-500/15 text-xs font-semibold text-indigo-300">
                {String(index + 1).padStart(2, "0")}
              </span>
              <div>
                <div className="text-sm font-medium text-gray-100">{layer.title}</div>
                <div className="text-xs text-indigo-200/55">{layer.desc}</div>
              </div>
            </div>
          ))}
        </div>
        <div className="relative mx-auto w-full max-w-xs">
          <svg viewBox="0 0 240 240" className="h-auto w-full" role="img" aria-label="맞춤 구성 중심 다이어그램">
            <circle cx="120" cy="120" r="108" fill="none" stroke="#312e81" strokeWidth="1" />
            <circle cx="120" cy="120" r="84" fill="none" stroke="#3730a3" strokeWidth="1.5" />
            <circle cx="120" cy="120" r="58" fill="none" stroke="#4f46e5" strokeWidth="1.5" />
            <circle cx="120" cy="120" r="32" fill="#312e81" fillOpacity="0.45" stroke="#818cf8" strokeWidth="1.5" />
            <text x="120" y="116" textAnchor="middle" fill="#e0e7ff" fontSize="11" fontWeight="600">
              아이리스
            </text>
            <text x="120" y="132" textAnchor="middle" fill="#a5b4fc" fontSize="9">
              맞춤 구성
            </text>
            <text x="120" y="28" textAnchor="middle" fill="#94a3b8" fontSize="9">
              브랜드
            </text>
            <text x="210" y="120" textAnchor="middle" fill="#94a3b8" fontSize="9">
              지식
            </text>
            <text x="120" y="220" textAnchor="middle" fill="#94a3b8" fontSize="9">
              넘김
            </text>
            <text x="30" y="120" textAnchor="middle" fill="#94a3b8" fontSize="9">
              채널
            </text>
          </svg>
        </div>
      </div>
    </DiagramFrame>
  );
}

/** 활용 영역 맵 */
export function UseCaseMapDiagram() {
  const areas = [
    { x: 40, y: 36, label: "제품 안내" },
    { x: 180, y: 36, label: "FAQ 응대" },
    { x: 320, y: 36, label: "기술지원" },
    { x: 460, y: 36, label: "상담 연결" },
  ];

  return (
    <DiagramFrame title="고객 접점 활용 맵" className="mb-8">
      <svg
        viewBox="0 0 560 160"
        className="h-auto w-full"
        role="img"
        aria-label="제품 안내, FAQ, 기술지원, 상담 연결 활용 맵"
      >
        <defs>
          <linearGradient id="irisLine" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#6366f1" stopOpacity="0.2" />
            <stop offset="50%" stopColor="#818cf8" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#6366f1" stopOpacity="0.2" />
          </linearGradient>
        </defs>
        <rect x="8" y="88" width="544" height="44" rx="12" fill="#111827" stroke="#1f2937" />
        <text x="280" y="115" textAnchor="middle" fill="#c7d2fe" fontSize="12">
          아이리스 기업용 챗봇 · 자사 기준 안내 + 담당 연결
        </text>
        <line x1="40" y1="72" x2="520" y2="72" stroke="url(#irisLine)" strokeWidth="2" />
        {areas.map((area) => (
          <g key={area.label}>
            <rect
              x={area.x}
              y={area.y}
              width="100"
              height="36"
              rx="10"
              fill="#0b1220"
              stroke="#312e81"
            />
            <text
              x={area.x + 50}
              y={area.y + 22}
              textAnchor="middle"
              fill="#e2e8f0"
              fontSize="11"
              fontWeight="600"
            >
              {area.label}
            </text>
            <line
              x1={area.x + 50}
              y1={area.y + 36}
              x2={area.x + 50}
              y2="88"
              stroke="#4f46e5"
              strokeOpacity="0.45"
              strokeWidth="1.5"
            />
          </g>
        ))}
      </svg>
    </DiagramFrame>
  );
}

/** 맞춤 구성 절차 타임라인 시각 */
export function ProcessTimelineDiagram() {
  const steps = [
    "문의 유형 파악",
    "답변·톤 맞춤",
    "상담 연결 설계",
    "시범 확인·조정",
  ];

  return (
    <DiagramFrame title="맞춤 구성 진행 순서" className="mb-8">
      <div className="hidden md:block">
        <svg viewBox="0 0 720 110" className="h-auto w-full" role="img" aria-label="맞춤 구성 4단계 순서">
          <line x1="60" y1="40" x2="660" y2="40" stroke="#312e81" strokeWidth="2" />
          {steps.map((step, index) => {
            const x = 60 + index * 200;
            return (
              <g key={step}>
                <circle cx={x} cy="40" r="10" fill="#1e1b4b" stroke="#818cf8" strokeWidth="2" />
                <text x={x} y="44" textAnchor="middle" fill="#c7d2fe" fontSize="9" fontWeight="700">
                  {index + 1}
                </text>
                <text x={x} y="78" textAnchor="middle" fill="#e2e8f0" fontSize="12" fontWeight="600">
                  {step}
                </text>
              </g>
            );
          })}
        </svg>
      </div>
      <ol className="grid gap-2 md:hidden">
        {steps.map((step, index) => (
          <li
            key={step}
            className="flex items-center gap-3 rounded-xl border border-gray-800 bg-gray-900/60 px-3 py-2 text-sm text-gray-200"
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-indigo-500/20 text-xs text-indigo-300">
              {index + 1}
            </span>
            {step}
          </li>
        ))}
      </ol>
    </DiagramFrame>
  );
}
