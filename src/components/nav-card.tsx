import type { ComponentType, ReactNode, SVGProps } from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

/** lucide 아이콘이나 직접 그린 아이콘(예: CandleIcon) 모두 받을 수 있는 형태 */
export type NavCardIcon = ComponentType<SVGProps<SVGSVGElement> & { strokeWidth?: number | string }>;

/**
 * 큰 이동 버튼 (홈 SNS 버튼과 같은 네온 알약 모양, globals.css 의 .neon).
 * 모바일에서 누르기 쉽게 화면 폭 전체 + 높이 76px 이상으로 크게 만듭니다.
 * [(아이콘)]  제목            [>]
 *             설명
 * - orange : 주황 테두리 (공연 목록, 셋리스트)
 * - hot    : 빨강~주황 테두리 + 진한 빛 (후기)
 *
 * 제목 글꼴: display(Unbounded, 날짜·영문) / heading(G마켓 산스, 한글 제목)
 * 아이콘은 icon(lucide 아이콘 등, 동그라미 안에 표시) 또는
 * iconElement(색이 정해진 그림, 예: CandleIcon) 중 하나를 넘깁니다.
 */
export function NavCard({
  href,
  icon: Icon,
  iconElement,
  title,
  description,
  tone = "orange",
  titleFont = "display",
}: {
  href: string;
  icon?: NavCardIcon;
  iconElement?: ReactNode;
  title: string;
  description?: string;
  tone?: "orange" | "hot";
  titleFont?: "display" | "heading";
}) {
  const hot = tone === "hot";

  return (
    <Link
      href={href}
      className={cn(
        "neon neon-spin group w-full rounded-full text-left outline-none transition-transform duration-300 hover:-translate-y-0.5 active:scale-[0.98]",
        "focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
        hot ? "neon-hot" : "neon-orange",
      )}
    >
      <span className="neon-inner flex min-h-[76px] items-center gap-4 py-4 pl-4 pr-5">
        {iconElement ??
          (Icon && (
            <span
              aria-hidden="true"
              className={cn(
                "grid size-12 shrink-0 place-items-center rounded-full",
                hot ? "bg-[#ff2828]/15 text-[#ffb27a]" : "bg-primary/12 text-primary",
              )}
            >
              <Icon className="size-6" />
            </span>
          ))}
        {/* break-keep: 한글이 단어 중간에서 줄바꿈되지 않게 (예: "받아가세/요!" 방지) */}
        <span className="flex min-w-0 flex-1 flex-col gap-0.5 break-keep">
          <span
            className={cn(
              "leading-tight",
              titleFont === "heading"
                ? "font-heading text-[21px]"
                : "font-display text-lg font-semibold tracking-[0.01em]",
            )}
          >
            {title}
          </span>
          {description && <span className="text-sm leading-snug text-muted-foreground">{description}</span>}
        </span>
        <ChevronRight
          aria-hidden="true"
          className="size-6 shrink-0 text-foreground/80 transition-transform group-hover:translate-x-0.5"
        />
        {/* 마우스를 올리면 스쳐 지나가는 빛줄기 */}
        <span aria-hidden="true" className="neon-shine" />
      </span>
    </Link>
  );
}
