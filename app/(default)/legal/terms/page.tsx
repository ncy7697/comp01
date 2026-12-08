import PageIllustration from "@/components/page-illustration";
import PageHero from "@/components/ui/page-hero";
import { site } from "@/lib/site";

export const metadata = {
  title: "이용약관",
  description: `${site.name} 웹사이트 이용약관`,
};

export default function TermsPage() {
  return (
    <>
      <PageIllustration />
      <div className="mx-auto max-w-3xl px-4 sm:px-6 pb-20">
        <PageHero title="이용약관" description="본 웹사이트 이용에 관한 기본 조건을 안내합니다." />
        <div className="space-y-6 text-sm leading-7 text-indigo-200/75">
          <section>
            <h2 className="mb-2 text-base font-semibold text-gray-100">1. 목적</h2>
            <p>본 약관은 {site.name} 웹사이트 이용과 관련한 권리·의무 및 책임사항을 규정합니다.</p>
          </section>
          <section>
            <h2 className="mb-2 text-base font-semibold text-gray-100">2. 콘텐츠</h2>
            <p>사이트에 게시된 문구·수치·자료는 소개 목적이며, 계약 조건은 별도 합의에 따릅니다.</p>
          </section>
          <section>
            <h2 className="mb-2 text-base font-semibold text-gray-100">3. 문의</h2>
            <p>약관 관련 문의는 {site.email}로 연락해 주세요.</p>
          </section>
        </div>
      </div>
    </>
  );
}
