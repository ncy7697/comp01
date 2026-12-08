import PageIllustration from "@/components/page-illustration";
import PageHero from "@/components/ui/page-hero";
import { site } from "@/lib/site";

export const metadata = {
  title: "이메일무단수집거부",
  description: "이메일 주소 무단 수집을 거부합니다.",
};

export default function EmailRefusalPage() {
  return (
    <>
      <PageIllustration />
      <div className="mx-auto max-w-3xl px-4 sm:px-6 pb-20">
        <PageHero
          title="이메일무단수집거부"
          description="게시된 이메일 주소의 무단 수집을 거부합니다."
        />
        <div className="space-y-4 text-sm leading-7 text-indigo-200/75">
          <p>
            본 웹사이트에 게시된 이메일 주소가 전자우편 수집 프로그램이나 그 밖의
            기술적 장치를 이용하여 무단으로 수집되는 것을 거부하며, 이를 위반 시
            정보통신망법에 의해 형사처벌될 수 있습니다.
          </p>
          <p>관련 문의: {site.email}</p>
        </div>
      </div>
    </>
  );
}
