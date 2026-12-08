import PageIllustration from "@/components/page-illustration";
import PageHero from "@/components/ui/page-hero";
import ContactForm from "@/components/contact-form";

export const metadata = {
  title: "도입 문의",
  description: "솔루션 도입, 데모(PoC), 투자(IR) 및 제휴 문의를 접수합니다.",
};

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ type?: string; product?: string }>;
}) {
  const params = await searchParams;

  return (
    <>
      <PageIllustration multiple />
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <PageHero
          eyebrow="Contact"
          title="AI 도입의 첫걸음부터 비즈니스 파트너십까지"
          description="문의 유형을 선택해 주시면 담당자가 영업일 기준 24시간 이내에 회신드립니다."
        />
        <div className="pb-16">
          <ContactForm
            initialType={params.type}
            initialProduct={params.product}
          />
        </div>
      </div>
    </>
  );
}
