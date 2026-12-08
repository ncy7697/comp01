import PageIllustration from "@/components/page-illustration";
import PageHero from "@/components/ui/page-hero";
import Cta from "@/components/cta";
import CasesList from "@/components/cases-list";

export const metadata = {
  title: "도입사례",
  description: "고객사 성공 스토리와 도입 전후 ROI 지표를 확인하세요.",
};

export default function CasesPage() {
  return (
    <>
      <PageIllustration />
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <PageHero
          eyebrow="Case Studies"
          title="고객사 성공 스토리와 ROI"
          description="도입 전후 수치 변화로 검증된 성과를 확인하세요."
        />
        <CasesList />
      </div>
      <Cta />
    </>
  );
}
