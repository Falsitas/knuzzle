import Link from "next/link";
import { ArrowLeft } from "lucide-react";

/** 하위 페이지 상단의 "처음으로" 링크 (회색 네온 알약, globals.css 의 .neon) */
export function BackLink({ href = "/", label = "처음으로" }: { href?: string; label?: string }) {
  return (
    <Link
      href={href}
      className="neon neon-soft mb-6 w-fit rounded-full outline-none focus-visible:ring-2 focus-visible:ring-ring"
    >
      <span className="neon-inner flex min-h-11 items-center gap-1.5 py-2.5 pl-3.5 pr-4.5 text-sm font-semibold text-foreground/85">
        <ArrowLeft aria-hidden="true" className="size-[18px]" />
        {label}
      </span>
    </Link>
  );
}
