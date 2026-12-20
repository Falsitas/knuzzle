import { Gift, MessageSquareText } from "lucide-react";
import { CandleIcon } from "@/components/candle-icon";
import { NavCard } from "@/components/nav-card";
import { reviewsHref } from "@/features/shows/queries";
import type { Show } from "@/features/shows/types";

/**
 * 공연 후기 페이지(/shows/<id>/reviews)로 가는 버튼.
 * 지금은 공연 페이지에서만 씁니다. 다른 페이지에 넣어도 같은 문구·모양으로 보입니다.
 * 문구는 공연의 후기 상태(show.reviews)에 따라 바뀝니다.
 * - "open"   : 공연 후기 EVENT (작성 + 선물)
 * - "closed" : 공연 후기 보기 (목록만)
 * - "none"   : 버튼 없음
 * 아이콘: 기본은 선물 / 말풍선, icon="candle" 을 넘기면 컵 받침 촛불 그림 (예전 셋리스트 페이지에서 쓰던 것)
 */
export function ReviewsCard({ show, icon = "default" }: { show: Show; icon?: "default" | "candle" }) {
  if (show.reviews === "none") return null;

  const open = show.reviews === "open";

  return (
    <NavCard
      href={reviewsHref(show)}
      {...(icon === "candle"
        ? { iconElement: <CandleIcon aria-hidden="true" className="size-12 shrink-0" /> }
        : { icon: open ? Gift : MessageSquareText })}
      tone="hot"
      titleFont="heading"
      title={open ? "공연 후기 EVENT" : "공연 후기 보기"}
      description={open ? "후기를 남기고 선물도 받아가세요!" : "관객분들이 남긴 후기 확인하기"}
    />
  );
}
