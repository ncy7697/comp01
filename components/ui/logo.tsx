import Link from "next/link";
import Image from "next/image";
import { site } from "@/lib/site";

export default function Logo() {
  return (
    <Link
      href="/"
      className="inline-flex shrink-0 items-center gap-2.5"
      aria-label={`${site.name} — ${site.nameMeaning}`}
    >
      <Image
        src={site.logo.mark}
        alt={`${site.name} mark`}
        width={32}
        height={32}
        className="rounded-lg"
        priority
        unoptimized
      />
      <span className="hidden leading-tight sm:inline">
        <span className="block text-sm font-semibold tracking-tight text-gray-100">
          {site.name}
        </span>
        <span className="block text-[10px] font-medium tracking-wide text-indigo-300/70">
          {site.nameMeaning}
        </span>
      </span>
    </Link>
  );
}
