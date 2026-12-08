export const metadata = {
  title: "홈",
  description:
    "AL AI Soft — Attentive Listening 기반 엔터프라이즈 AI로 고객·업무 대화를 연결합니다.",
};

import PageIllustration from "@/components/page-illustration";
import Hero from "@/components/hero-home";
import TrustStrip from "@/components/trust-strip";
import ProductCatalog from "@/components/product-catalog";
import SecurityArchitecture from "@/components/security-architecture";
import CasesHighlight from "@/components/cases-highlight";
import CompanyHighlight from "@/components/company-highlight";
import InsightsHighlight from "@/components/insights-highlight";
import Cta from "@/components/cta";

export default function Home() {
  return (
    <>
      <PageIllustration />
      <Hero />
      <TrustStrip />
      <ProductCatalog />
      <SecurityArchitecture />
      <CasesHighlight />
      <CompanyHighlight />
      <InsightsHighlight />
      <Cta />
    </>
  );
}
