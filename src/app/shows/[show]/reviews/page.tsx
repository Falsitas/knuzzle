import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BackLink } from "@/components/back-link";
import { Separator } from "@/components/ui/separator";
import { CommentForm } from "@/features/comments/components/comment-form";
import { CommentList } from "@/features/comments/components/comment-list";
import { getSongTitles } from "@/features/setlist/parts";
import { shows } from "@/features/shows/data";
import { getShow, showDay, showHref, showLabel } from "@/features/shows/queries";

// 후기가 있는 공연(open·closed)만 후기 페이지의 틀을 빌드 때 미리 만들고, 후기 목록만 요청 때 불러옵니다.
export function generateStaticParams() {
  return shows.filter((s) => s.reviews !== "none").map((s) => ({ show: String(s.id) }));
}

export async function generateMetadata({
  params,
}: PageProps<"/shows/[show]/reviews">): Promise<Metadata> {
  const show = getShow((await params).show);
  if (!show || show.reviews === "none") return {};
  return { title: `공연 후기 · ${showLabel(show)}` };
}

/**
 * 공연 후기 페이지 (show.reviews 에 따라)
 * - "open"   : 후기 이벤트. 위에서 작성하고, 아래에서 남겨진 후기를 확인
 * - "closed" : 이벤트가 끝난 공연. 남겨진 후기 목록만
 */
export default function ReviewsPage({ params }: PageProps<"/shows/[show]/reviews">) {
  return (
    <main className="mx-auto w-full max-w-md px-5 pb-16 pt-6">
      {/* URL 값(params)은 Suspense 안에서 읽습니다 (Cache Components 규칙). */}
      <Suspense>
        {params.then(({ show }) => (
          <ReviewsContent param={show} />
        ))}
      </Suspense>
    </main>
  );
}

function ReviewsContent({ param }: { param: string }) {
  const show = getShow(param);
  // 없는 공연이거나 후기 이벤트가 없던 공연이면 404
  if (!show || show.reviews === "none") notFound();

  return (
    <>
      <BackLink href={showHref(show)} label="공연 정보" />

      {show.reviews === "open" ? (
        <section aria-labelledby="review-event-title" className="rounded-3xl border bg-card px-5 pb-6 pt-5">
          <header className="mb-4 rounded-2xl bg-background/70 px-5 py-6">
            <h1 id="review-event-title" className="text-3xl font-bold text-primary">
              너도 즐겼잖아?
            </h1>
            <p className="mt-4 text-lg">KNUZZLE LIVE REVIEW EVENT</p>
            <p className="mt-1 text-sm text-muted-foreground">{showDay(show)}</p>
          </header>

          <CommentForm showId={show.id} songOptions={getSongTitles(show)} />
        </section>
      ) : (
        <header className="rounded-3xl border bg-card px-5 py-6">
          <h1 className="text-3xl font-bold text-primary">공연 후기</h1>
          <p className="mt-4 text-lg">KNUZZLE LIVE REVIEW</p>
          <p className="mt-1 text-sm text-muted-foreground">
            {showDay(show)} · {show.venue}
          </p>
        </header>
      )}

      <section className={show.reviews === "open" ? "mt-14" : "mt-10"} aria-labelledby="reviews-heading">
        <Suspense
          fallback={
            <>
              <h2 id="reviews-heading" className="text-2xl font-bold">
                남겨진 후기
              </h2>
              <Separator className="mb-2 mt-4" />
              <p className="py-8 text-center text-sm text-muted-foreground">불러오는 중…</p>
            </>
          }
        >
          <CommentList show={show} />
        </Suspense>
      </section>
    </>
  );
}
