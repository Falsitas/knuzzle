import { Gift, MessageSquareText } from "lucide-react";
import { CandleBadge } from "@/components/candle-icon";
import { NavCard } from "@/components/nav-card";
import { reviewsHref } from "@/features/shows/queries";
import type { Show } from "@/features/shows/types";

/**
 * 공연 후기 페이지(/shows/<id>/reviews)로 가는 버튼.
 * 공연 페이지와 셋리스트 페이지에서 같이 씁니다. 문구를 바꾸면 모든 곳에 함께 반영됩니다.
 * 문구는 공연의 후기 상태(show.reviews)에 따라 바뀝니다.
 * - "open"   : 공연 후기 EVENT (작성 + 선물)
 * - "closed" : 공연 후기 보기 (목록만)
 * - "none"   : 버튼 없음
 * 아이콘: 공연 페이지는 기본(선물 / 말풍선), 셋리스트는 컵 받침 촛불 그림 배지 (icon="candle")
 */
export function ReviewsCard({ show, icon = "default" }: { show: Show; icon?: "default" | "candle" }) {
  if (show.reviews === "none") return null;

  const open = show.reviews === "open";

  return (
    <NavCard
      href={reviewsHref(show)}
      {...(icon === "candle"
        ? { iconElement: <CandleBadge /> }
        : { icon: open ? Gift : MessageSquareText })}
      variant="primary"
      title={open ? "공연 후기 EVENT" : "공연 후기 보기"}
      description={open ? "후기를 남기고 선물도 받아가세요!" : "관객분들이 남겨주신 후기를 확인해보세요"}
    />
  );
}
