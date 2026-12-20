import { Music } from "lucide-react";
import type { Show } from "@/features/shows/types";
import { commentsSlugOf } from "@/features/shows/queries";
import { isUsingMemoryStore, listPublicComments } from "../service";

const dateFormat = new Intl.DateTimeFormat("ko-KR", {
  timeZone: "Asia/Seoul",
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
  hour: "2-digit",
  minute: "2-digit",
  hour12: false,
});

/** 이 공연에 남겨진 후기 목록. SNS 게시에 동의한 후기만 보입니다 (service.ts 참고). */
export async function CommentList({ show }: { show: Show }) {
  const comments = await listPublicComments(commentsSlugOf(show));

  return (
    <>
      <h2 id="reviews-heading" className="flex items-center gap-2 font-heading text-2xl">
        남겨진 후기
        <span className="inline-flex h-[26px] min-w-8 items-center justify-center rounded-full bg-primary px-2.5 font-display text-[13px] font-extrabold text-primary-foreground">
          {comments.length}
        </span>
      </h2>
      <p className="mt-1 text-[13px] text-muted-foreground">SNS 게시에 동의한 후기만 보여요.</p>

      {isUsingMemoryStore() && (
        <p className="mt-4 rounded-2xl border border-primary/40 px-4 py-2.5 text-xs text-primary">
          DATABASE_URL 이 없어 임시 메모리 저장소를 쓰는 중이에요. 서버를 재시작하면 후기가 사라집니다.
        </p>
      )}

      {comments.length === 0 ? (
        <p className="py-8 text-center text-sm text-muted-foreground">
          {show.reviews === "open" ? "첫 후기를 남겨보세요." : "남겨진 후기가 없어요."}
        </p>
      ) : (
        <ul className="mt-4 flex flex-col gap-2.5">
          {comments.map((c) => (
            <li key={c.id} className="neon neon-soft rounded-[22px]">
              <div className="neon-inner flex flex-col gap-1 px-[18px] py-3.5">
                <div className="flex items-baseline justify-between gap-3">
                  <span className="truncate text-sm font-bold text-primary">{c.displayName}</span>
                  <time
                    dateTime={c.createdAt.toISOString()}
                    className="shrink-0 text-[11px] tabular-nums text-muted-foreground"
                  >
                    {dateFormat.format(c.createdAt)}
                  </time>
                </div>
                {c.favoriteSong && (
                  <span className="flex items-center gap-1 text-xs text-muted-foreground">
                    <Music aria-hidden="true" className="size-3 text-primary" />
                    {c.favoriteSong}
                  </span>
                )}
                <p className="mt-0.5 whitespace-pre-wrap break-words break-keep text-sm leading-relaxed">{c.content}</p>
              </div>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
