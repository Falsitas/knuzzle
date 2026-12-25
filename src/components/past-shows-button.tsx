import Link from "next/link";
import { ArrowRight, Ticket } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * 홈의 "지난공연보기" 버튼. 공연 목록(/shows)으로 이동합니다.
 * 홈에서 가장 먼저 눈에 띄도록, 검은 네온 버튼들과 달리 안쪽을 주황으로 채웁니다
 * (globals.css 의 .neon-solid). 빛줄기도 가만히 있을 때 몇 초마다 스쳐 지나갑니다.
 */
export function PastShowsButton({ className }: { className?: string }) {
  return (
    <Link
      href="/shows"
      className={cn(
        "neon neon-solid neon-spin group w-full rounded-full text-primary-foreground outline-none transition-transform duration-300 hover:-translate-y-0.5 active:scale-[0.97]",
        "focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
        className,
      )}
    >
      <span className="neon-inner flex min-h-[76px] items-center justify-center gap-3 px-5 py-4">
        <Ticket
          aria-hidden="true"
          className="size-7 shrink-0 transition-transform duration-300 group-hover:-rotate-12 group-hover:scale-110"
        />
        <span className="font-heading text-[22px] leading-none">지난공연보기</span>
        <ArrowRight
          aria-hidden="true"
          className="size-6 shrink-0 transition-transform duration-300 group-hover:translate-x-1"
        />
        <span aria-hidden="true" className="neon-shine" />
      </span>
    </Link>
  );
}
