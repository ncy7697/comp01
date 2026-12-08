/**
 * 기업용 채팅 솔루션 상세 콘텐츠
 *
 * 제품명 교체: 아래 `name`만 수정하면 페이지·메뉴·SEO·CTA에 반영됩니다.
 * (본문 조사 '은/는'은 nameParticle에서 함께 맞춰 주세요.)
 */

/** 임시 제품명 — 실제 제품명으로 교체 */
const PRODUCT_NAME = "챗브릿지";
/** 제품명 뒤 조사 (챗브릿지→는, 응대온→은 등) */
const NAME_PARTICLE = "는";

export const chatBridge = {
  slug: "chat",
  name: PRODUCT_NAME,
  categoryLabel: "기업용 채팅 솔루션",
  path: "/solutions/chat",
  /** 공식 스크린샷 경로. 없으면 null → 상담 예시 UI 사용 */
  screenshots: {
    customer: null as string | null,
    agent: null as string | null,
  },
  seo: {
    title: `${PRODUCT_NAME} 기업용 채팅 솔루션`,
    description: `${PRODUCT_NAME}${NAME_PARTICLE} 웹사이트 고객 상담과 사내·파트너 업무 대화를 한곳에서 이어가는 기업용 채팅 솔루션입니다.`,
  },
  hero: {
    title: "고객이 보고 있는 화면에서 바로 대화를 시작하세요",
    description: `${PRODUCT_NAME}${NAME_PARTICLE} 기업의 웹사이트와 서비스에 채팅 상담을 제공하는 솔루션입니다. 제품을 살펴보는 고객은 궁금한 점을 바로 물어보고, 담당자는 대화를 통해 필요한 안내를 이어갈 수 있습니다. 고객 응대뿐 아니라 사내 협업·파트너 문의에도 같은 대화 흐름을 활용할 수 있습니다.`,
  },
  cta: {
    primary: {
      label: "제품 데모 문의",
      href: `/contact?type=demo&product=chat`,
    },
    secondary: {
      label: "도입 상담",
      href: `/contact?type=sales&product=chat`,
    },
    closing: {
      label: "채팅 솔루션 도입 상담",
      href: `/contact?type=sales&product=chat`,
    },
  },
  /** 고객(외부) 접점 */
  useCases: [
    {
      title: "회사 홈페이지의 제품 문의",
      description:
        "홈페이지를 둘러보는 방문자가 제품·서비스에 대해 바로 질문하고, 담당자가 채팅으로 안내를 이어갑니다.",
    },
    {
      title: "제품 상세 페이지의 기능·견적 문의",
      description:
        "기능을 확인 중인 고객이 상세 화면에서 견적·옵션을 물어보면, 상담 담당자가 같은 맥락으로 답변할 수 있습니다.",
    },
    {
      title: "고객지원 페이지의 사용 문의",
      description:
        "이용 중 궁금한 점을 지원 페이지 채팅으로 남기면, 담당자가 사용 방법을 안내하며 응대를 이어갑니다.",
    },
  ],
  /** 회사 내부에서 사용하는 채팅 */
  internalUseCases: [
    {
      title: "부서 간 업무 문의·인수인계",
      description:
        "영업·기술·운영 등 부서 간에 진행 중인 건을 채팅으로 빠르게 묻고, 담당자에게 맥락을 넘겨 업무를 이어갑니다.",
    },
    {
      title: "현장·본사 실시간 확인",
      description:
        "현장 담당자가 본사에 재고·일정·정책 여부를 바로 확인하고, 답변을 기준으로 고객·작업 대응을 이어갈 수 있습니다.",
    },
    {
      title: "내부 지원 창구(헬프데스크)",
      description:
        "임직원의 IT·총무·인사 문의처럼 사내 지원 요청을 채팅으로 접수하고, 담당 팀이 안내와 처리를 이어갑니다.",
    },
  ],
  /** 그 외 활용 */
  otherUseCases: [
    {
      title: "파트너·대리점 포털 문의",
      description:
        "파트너사가 포털에서 상품·정산·정책 관련 질문을 남기면, 담당자가 채팅으로 안내하고 후속 논의를 이어갑니다.",
    },
    {
      title: "회원·마이페이지 이용 안내",
      description:
        "로그인 후 이용 화면에서 계정·결제·이용 절차를 물어보면, 상담 담당자가 해당 맥락으로 안내할 수 있습니다.",
    },
    {
      title: "행사·캠페인 랜딩 상담",
      description:
        "프로모션·웨비나·채용 설명회 페이지에서 참가·신청 관련 질문을 받고, 담당자가 바로 답하며 신청을 도울 수 있습니다.",
    },
  ],
  consultationExamples: {
    label: "상담 예시",
    customer: {
      title: "고객용 화면",
      subtitle: "웹사이트에서 보이는 채팅",
      messages: [
        {
          role: "agent" as const,
          text: `안녕하세요. ${PRODUCT_NAME} 상담입니다. 무엇을 도와드릴까요?`,
        },
        {
          role: "customer" as const,
          text: "이 제품 기능 범위가 궁금해요.",
        },
        {
          role: "agent" as const,
          text: "현재 보고 계신 화면 기준으로 주요 기능을 안내해 드릴게요. 원하시면 견적 상담으로도 이어갈 수 있습니다.",
        },
        {
          role: "customer" as const,
          text: "도입 상담도 가능할까요?",
        },
        {
          role: "agent" as const,
          text: "가능합니다. 적용하고 싶은 페이지를 알려주시면 담당자가 도입 범위를 함께 검토해 드립니다.",
        },
      ],
    },
    agent: {
      title: "상담 담당자 화면",
      subtitle: "담당자가 대화를 이어가는 화면",
      messages: [
        {
          role: "system" as const,
          text: "방문 페이지: 제품 상세 · 신규 문의",
        },
        {
          role: "customer" as const,
          text: "이 제품 기능 범위가 궁금해요.",
        },
        {
          role: "agent" as const,
          text: "주요 기능과 적용 가능 범위를 안내드렸습니다. 견적·도입 상담 희망 여부를 확인 중입니다.",
        },
        {
          role: "customer" as const,
          text: "도입 상담도 가능할까요?",
        },
        {
          role: "agent" as const,
          text: "적용 희망 화면을 여쭙고, 도입 상담으로 연결하겠습니다.",
        },
      ],
    },
    internal: {
      title: "사내 업무 채팅 예시",
      subtitle: "부서 간 문의·인수인계",
      messages: [
        {
          role: "system" as const,
          text: "채널: 영업 ↔ 기술지원 · 건명: A사 도입 검토",
        },
        {
          role: "customer" as const,
          text: "A사에서 On-Premise 가능 여부 물어보셨는데, 이번 주 회신 가능한가요?",
        },
        {
          role: "agent" as const,
          text: "가능합니다. 망 환경만 확인해 주시면 내일 오전까지 회신안 드리겠습니다.",
        },
        {
          role: "customer" as const,
          text: "고객사는 폐쇄망이고, 담당자 연락처는 공유해 둘게요.",
        },
        {
          role: "agent" as const,
          text: "접수했습니다. 확인 후 영업 회신용 메모로 정리해 전달드리겠습니다.",
        },
      ],
    },
  },
  /** API 기반 화면 커스터마이징 */
  apiCustomization: {
    eyebrow: "API & UI",
    title: "API로 화면을 직접 맞춰, 우리 서비스 UI에 특화할 수 있습니다",
    description: `${PRODUCT_NAME}${NAME_PARTICLE} 대화·채널·메시지 기능을 API로 제공해, 기본 위젯 없이도 고객사 화면 설계에 맞게 채팅 UI를 구성할 수 있습니다. 브랜드·레이아웃·인터랙션을 서비스에 녹여 쓰면 됩니다.`,
    points: [
      {
        title: "화면단 UI를 자유롭게 구성",
        description:
          "채팅창 위치, 버튼, 색감, 타이포, 진입 방식을 자사 웹·앱 디자인 시스템에 맞춰 구현할 수 있습니다. 고정된 기본 위젯 형태에 묶이지 않습니다.",
      },
      {
        title: "대화·메시지 API 연동",
        description:
          "메시지 송수신, 대화방 생성·연결, 상담 상태 같은 핵심 흐름을 API로 다루어 자사 프론트엔드와 자연스럽게 붙일 수 있습니다.",
      },
      {
        title: "서비스 화면 안에 임베드",
        description:
          "홈페이지, 제품 상세, 마이페이지, 사내 포털 등 실제 업무 화면 안에 채팅을 심어, 사용자가 화면을 떠나지 않고 대화를 이어가게 할 수 있습니다.",
      },
      {
        title: "업무 맥락과 함께 확장",
        description:
          "로그인한 회원 정보, 보고 있는 상품, 진행 중인 문의 건처럼 화면 맥락을 대화와 연결해 더 정확한 안내·업무 처리를 도울 수 있습니다.",
      },
    ],
    flow: [
      "자사 화면(UI)",
      "채팅 API 연동",
      "대화·상담 처리",
      "브랜드에 맞는 경험",
    ],
  },
  /**
   * 카카오 등 일반 메신저형 채팅 대비 장점만 정리
   * (비교 대상은 소비자용·메신저형 채팅 서비스 일반)
   */
  vsMessenger: {
    eyebrow: "Why ChatBridge",
    title: "카카오 같은 일반 채팅 서비스와 무엇이 다른가요?",
    description:
      "메신저형 서비스는 ‘사람끼리 대화’에 강합니다. 기업용 채팅 솔루션은 ‘우리 서비스 화면 안에서, 우리 방식으로 상담·업무를 이어가는 것’에 초점을 둡니다. 아래는 그 관점의 장점만 정리한 내용입니다.",
    advantages: [
      {
        title: "우리 웹·앱 화면에 바로 붙습니다",
        detail:
          "고객이 카카오톡 등 다른 앱으로 이동하지 않아도, 지금 보고 있는 홈페이지·제품·포털 화면에서 바로 대화를 시작할 수 있습니다. 문의 맥락이 끊기지 않습니다.",
      },
      {
        title: "UI를 자사 브랜드에 맞게 특화할 수 있습니다",
        detail:
          "API로 화면단을 직접 구성해 로고, 색, 레이아웃, 진입 버튼을 서비스 디자인에 맞출 수 있습니다. 공용 메신저 UI에 의존하지 않고 ‘우리 제품의 일부’처럼 보이게 만들 수 있습니다.",
      },
      {
        title: "고객 상담과 사내·파트너 업무를 한 흐름으로 씁니다",
        detail:
          "외부 고객 응대뿐 아니라 부서 간 문의, 현장 확인, 파트너 포털 상담처럼 업무용 대화까지 같은 솔루션 안에서 구성할 수 있습니다.",
      },
      {
        title: "보고 있는 페이지·업무 맥락을 살려 안내합니다",
        detail:
          "어떤 상품을 보는지, 어떤 메뉴에 있는지 같은 화면 정보를 바탕으로 상담을 이어갈 수 있어, 처음부터 상황을 다시 설명하는 부담을 줄입니다.",
      },
      {
        title: "기업 서비스에 맞는 도입·운영이 가능합니다",
        detail:
          "상담 채널을 자사 서비스 접점에 두고, 적용 화면·담당 연결 방식을 회사 운영에 맞게 설계할 수 있습니다. ‘개인 메신저에 문의하세요’가 아니라 ‘서비스 안에서 상담이 시작’됩니다.",
      },
      {
        title: "개발팀이 UI·연동을 통제할 수 있습니다",
        detail:
          "API 기준으로 프론트엔드를 구현하므로, 필요하면 위젯 형태가 아닌 완전 커스텀 채팅 화면으로도 확장할 수 있습니다. 디자인 시스템·배포 주기와 맞추기 쉽습니다.",
      },
    ],
  },
  closing: {
    title: "어떤 화면에 채팅을 적용하고 싶으신가요?",
    description:
      "고객 접점(홈페이지·제품·지원)뿐 아니라 사내 협업, 파트너 포털, 캠페인 페이지, API 기반 맞춤 UI 등 적용하고 싶은 방식을 알려주세요. 담당자가 도입 범위와 상담 방식을 함께 검토합니다.",
  },
} as const;
