import Link from "next/link";
import PageIllustration from "@/components/page-illustration";
import PageHero from "@/components/ui/page-hero";

export const metadata = {
  title: "문의 접수 완료",
  description: "문의가 정상적으로 접수되었습니다.",
};

export default function ContactThanksPage() {
  return (
    <>
      <PageIllustration />
      <div className="mx-auto max-w-3xl px-4 sm:px-6 pb-20">
        <PageHero
          eyebrow="Thank you"
          title="문의가 접수되었습니다"
          description="담당자가 내용을 확인한 뒤 영업일 기준 24시간 이내에 연락드리겠습니다."
        />
        <div className="flex justify-center gap-3">
          <Link href="/" className="btn bg-linear-to-t from-indigo-600 to-indigo-500 text-white">
            홈으로
          </Link>
          <Link href="/solutions" className="btn bg-gray-800 text-gray-200">
            솔루션 보기
          </Link>
        </div>
      </div>
    </>
  );
}
