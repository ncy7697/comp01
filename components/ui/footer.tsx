import Logo from "./logo";
import Image from "next/image";
import Link from "next/link";
import FooterIllustration from "@/public/images/footer-illustration.svg";
import { site } from "@/lib/site";
import { chatBridge } from "@/lib/products/chat-bridge";
import { irisChatbot } from "@/lib/products/iris-chatbot";

export default function Footer() {
  return (
    <footer>
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <div
          className="pointer-events-none absolute bottom-0 left-1/2 -z-10 -translate-x-1/2"
          aria-hidden="true"
        >
          <Image
            className="max-w-none"
            src={FooterIllustration}
            width={1076}
            height={378}
            alt="Footer illustration"
          />
        </div>
        <div className="grid grid-cols-2 justify-between gap-12 py-8 md:grid-cols-4 md:py-12 lg:grid-cols-[repeat(4,minmax(0,160px))_1fr] xl:gap-16">
          <div className="space-y-2">
            <h3 className="text-sm font-medium text-gray-200">솔루션</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link className="text-indigo-200/65 transition hover:text-indigo-500" href="/solutions">
                  제품 라인업
                </Link>
              </li>
              <li>
                <Link className="text-indigo-200/65 transition hover:text-indigo-500" href={chatBridge.path}>
                  {chatBridge.name} 채팅
                </Link>
              </li>
              <li>
                <Link className="text-indigo-200/65 transition hover:text-indigo-500" href={irisChatbot.path}>
                  {irisChatbot.name} 챗봇
                </Link>
              </li>
              <li>
                <Link className="text-indigo-200/65 transition hover:text-indigo-500" href="/solutions/architecture">
                  AI 엔진·아키텍처
                </Link>
              </li>
              <li>
                <Link className="text-indigo-200/65 transition hover:text-indigo-500" href="/solutions/security">
                  보안·컴플라이언스
                </Link>
              </li>
              <li>
                <Link className="text-indigo-200/65 transition hover:text-indigo-500" href="/cases">
                  도입사례
                </Link>
              </li>
            </ul>
          </div>
          <div className="space-y-2">
            <h3 className="text-sm font-medium text-gray-200">회사</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link className="text-indigo-200/65 transition hover:text-indigo-500" href="/company">
                  회사소개
                </Link>
              </li>
              <li>
                <Link className="text-indigo-200/65 transition hover:text-indigo-500" href="/company#leadership">
                  리더십
                </Link>
              </li>
              <li>
                <Link className="text-indigo-200/65 transition hover:text-indigo-500" href="/careers">
                  인재채용
                </Link>
              </li>
              <li>
                <Link className="text-indigo-200/65 transition hover:text-indigo-500" href="/contact?type=ir">
                  IR·제휴 문의
                </Link>
              </li>
            </ul>
          </div>
          <div className="space-y-2">
            <h3 className="text-sm font-medium text-gray-200">인사이트</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link className="text-indigo-200/65 transition hover:text-indigo-500" href="/resources/blog">
                  테크 블로그
                </Link>
              </li>
              <li>
                <Link className="text-indigo-200/65 transition hover:text-indigo-500" href="/resources/press">
                  언론보도
                </Link>
              </li>
              <li>
                <Link className="text-indigo-200/65 transition hover:text-indigo-500" href="/resources/downloads">
                  자료 다운로드
                </Link>
              </li>
            </ul>
          </div>
          <div className="space-y-2">
            <h3 className="text-sm font-medium text-gray-200">법적 고지</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link className="font-semibold text-indigo-200 transition hover:text-indigo-500" href="/legal/privacy">
                  개인정보처리방침
                </Link>
              </li>
              <li>
                <Link className="text-indigo-200/65 transition hover:text-indigo-500" href="/legal/terms">
                  이용약관
                </Link>
              </li>
              <li>
                <Link className="text-indigo-200/65 transition hover:text-indigo-500" href="/legal/email">
                  이메일무단수집거부
                </Link>
              </li>
              <li>
                <Link className="text-indigo-200/65 transition hover:text-indigo-500" href="/contact">
                  문의하기
                </Link>
              </li>
            </ul>
          </div>
          <div className="col-span-2 md:col-span-4 lg:col-span-1">
            <div className="mb-3">
              <Logo />
            </div>
            <div className="space-y-1 text-sm text-indigo-200/65">
              <p>
                {site.name}
                <span className="text-gray-600"> · </span>
                {site.nameMeaning}
              </p>
              <p>대표자 {site.ceo}</p>
              <p>{site.address}</p>
              <p>
                T. {site.phone} · F. {site.fax}
              </p>
              <p>
                E.{" "}
                <a className="transition hover:text-indigo-500" href={`mailto:${site.email}`}>
                  {site.email}
                </a>
              </p>
              <p>개인정보보호책임자 {site.cpo}</p>
              <p className="pt-2 text-gray-500">{site.copyright}</p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
