export const metadata = {
  title: "홈 | 에더랩스",
  description:
    "비즈니스의 복잡한 데이터를 가장 신뢰할 수 있는 엔터프라이즈 AI로 해결합니다.",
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
