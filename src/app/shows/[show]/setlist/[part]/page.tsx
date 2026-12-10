import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BackLink } from "@/components/back-link";
import { cn } from "@/lib/utils";
import { ReviewEventCard } from "@/features/comments/components/review-event-card";
import { SetlistHeading } from "@/features/setlist/components/setlist-heading";
import { SongList } from "@/features/setlist/components/song-list";
import { setlistFontVariables } from "@/features/setlist/fonts";
import { getPart, getParts } from "@/features/setlist/parts";
import { shows } from "@/features/shows/data";
import { getShow, reviewsHref, showHref, showLabel } from "@/features/shows/queries";

// 모든 공연의 1부, 2부… 페이지를 빌드 시점에 미리 만들어 둡니다.
export function generateStaticParams() {
  return shows.flatMap((show) =>
    getParts(show).map((p) => ({ show: show.slug, part: String(p.number) })),
  );
}

export async function generateMetadata({
  params,
}: PageProps<"/shows/[show]/setlist/[part]">): Promise<Metadata> {
  const { show: slug, part: partParam } = await params;
  const show = getShow(slug);
  const part = show && getPart(show, partParam);
  if (!show || !part) return {};
  return { title: `${part.title} 셋리스트 · ${showLabel(show)}` };
}

export default function SetlistPartPage({ params }: PageProps<"/shows/[show]/setlist/[part]">) {
  return (
    <main className={cn("mx-auto w-full max-w-md px-5 pb-16 pt-6", setlistFontVariables)}>
      {/*
        URL 값(params)은 Suspense 안에서 읽습니다 (Cache Components 규칙).
        공연·부 페이지는 빌드 때 미리 만들어지므로 실제로는 기다림 없이 바로 보입니다.
      */}
      <Suspense>
        {params.then(({ show, part }) => (
          <PartContent slug={show} partParam={part} />
        ))}
      </Suspense>
    </main>
  );
}

function PartContent({ slug, partParam }: { slug: string; partParam: string }) {
  const show = getShow(slug);
  const part = show && getPart(show, partParam);
  if (!show || !part) notFound();

  return (
    <>
      <BackLink href={showHref(show)} label="공연 정보" />

      <SetlistHeading partTitle={part.title} subtitle={show.title} />

      <SongList songs={part.songs} />

      {/* 셋리스트를 본 뒤 후기 이벤트로 (공연 페이지와 같은 버튼, 아이콘만 촛불) */}
      <nav aria-label="공연 후기" className="mt-10">
        <ReviewEventCard href={reviewsHref(show)} icon="candle" />
      </nav>
    </>
  );
}
