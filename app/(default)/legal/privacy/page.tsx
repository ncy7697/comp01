import PageIllustration from "@/components/page-illustration";
import PageHero from "@/components/ui/page-hero";
import { site } from "@/lib/site";

export const metadata = {
  title: "개인정보처리방침",
  description: `${site.name} 개인정보처리방침`,
};

export default function PrivacyPage() {
  return (
    <>
      <PageIllustration />
      <div className="mx-auto max-w-3xl px-4 sm:px-6 pb-20">
        <PageHero title="개인정보처리방침" description={`${site.name}은(는) 관련 법령에 따라 개인정보를 보호합니다.`} />
        <div className="space-y-6 text-sm leading-7 text-indigo-200/75">
          <section>
            <h2 className="mb-2 text-base font-semibold text-gray-100">1. 수집 항목</h2>
            <p>문의 접수 시 회사명, 이름, 이메일, 연락처, 문의 내용 및 선택적으로 관심 제품·배포 방식·IR 미팅 희망 여부를 수집합니다.</p>
          </section>
          <section>
            <h2 className="mb-2 text-base font-semibold text-gray-100">2. 이용 목적</h2>
            <p>문의 응대, 데모·PoC 일정 조율, IR·제휴 상담, 서비스 개선을 위해 사용합니다.</p>
          </section>
          <section>
            <h2 className="mb-2 text-base font-semibold text-gray-100">3. 보유 기간</h2>
            <p>문의 목적 달성 후 지체 없이 파기하며, 관련 법령에 따라 보관이 필요한 경우 해당 기간 동안 보관합니다.</p>
          </section>
          <section>
            <h2 className="mb-2 text-base font-semibold text-gray-100">4. 개인정보보호책임자</h2>
            <p>
              {site.cpo} · {site.email} · {site.phone}
            </p>
          </section>
        </div>
      </div>
    </>
  );
}
