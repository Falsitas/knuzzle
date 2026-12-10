import { Gift } from "lucide-react";
import { CandleBadge } from "@/components/candle-icon";
import { NavCard } from "@/components/nav-card";

/**
 * 공연 후기 이벤트 페이지(/shows/<slug>/reviews)로 가는 버튼.
 * 공연 페이지와 셋리스트 페이지에서 같이 씁니다. 문구를 바꾸면 모든 곳에 함께 반영됩니다.
 * - 공연 페이지: 선물 아이콘 (기본)
 * - 셋리스트: 컵 받침 촛불 그림 배지 (icon="candle")
 */
export function ReviewEventCard({
  href,
  icon = "gift",
}: {
  href: string;
  icon?: "gift" | "candle";
}) {
  return (
    <NavCard
      href={href}
      {...(icon === "candle" ? { iconElement: <CandleBadge /> } : { icon: Gift })}
      variant="primary"
      title="공연 후기 EVENT"
      description="후기를 남기고 선물도 받아가세요!"
    />
  );
}
