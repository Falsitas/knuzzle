import { CalendarDays } from "lucide-react";
import { NavCard } from "@/components/nav-card";
import { showDay, showHref } from "../queries";
import type { Show } from "../types";

/** 공연 목록. 공연마다 공연 페이지(/shows/<slug>)로 가는 카드 하나씩 */
export function ShowList({ shows }: { shows: Show[] }) {
  if (shows.length === 0) {
    return <p className="py-8 text-center text-sm text-muted-foreground">아직 등록된 공연이 없어요.</p>;
  }

  return (
    <ul className="flex w-full flex-col gap-4">
      {shows.map((show) => (
        <li key={show.slug}>
          <NavCard
            href={showHref(show)}
            icon={CalendarDays}
            title={show.title || showDay(show)}
            description={show.title ? `${showDay(show)} · ${show.venue}` : show.venue}
          />
        </li>
      ))}
    </ul>
  );
}
