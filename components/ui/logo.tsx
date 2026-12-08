import Link from "next/link";
import Image from "next/image";
import logo from "@/public/images/logo.svg";
import { site } from "@/lib/site";

export default function Logo() {
  return (
    <Link href="/" className="inline-flex shrink-0 items-center gap-2" aria-label={site.name}>
      <Image src={logo} alt={`${site.name} Logo`} width={32} height={32} />
      <span className="hidden text-sm font-semibold text-gray-100 sm:inline">
        {site.name}
      </span>
    </Link>
  );
}
