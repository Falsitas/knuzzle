import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BackLink } from "@/components/back-link";
import { SetlistHeading } from "@/features/setlist/components/setlist-heading";
import { SongList } from "@/features/setlist/components/song-list";
import { getPart, getParts } from "@/features/setlist/parts";
import { shows } from "@/features/shows/data";
import { getShow, showDay, showHref, showLabel } from "@/features/shows/queries";

// 모든 공연의 1부, 2부… 페이지를 빌드 시점에 미리 만들어 둡니다.
export function generateStaticParams() {
  return shows.flatMap((show) =>
    getParts(show).map((p) => ({ show: String(show.id), part: String(p.number) })),
  );
}

export async function generateMetadata({
  params,
}: PageProps<"/shows/[show]/setlist/[part]">): Promise<Metadata> {
  const { show: showParam, part: partParam } = await params;
  const show = getShow(showParam);
  const part = show && getPart(show, partParam);
  if (!show || !part) return {};
  return { title: `${part.title} 셋리스트 · ${showLabel(show)}` };
}

export default function SetlistPartPage({ params }: PageProps<"/shows/[show]/setlist/[part]">) {
  return (
    <main className="mx-auto w-full max-w-md px-5 pb-16 pt-6">
      {/*
        URL 값(params)은 Suspense 안에서 읽습니다 (Cache Components 규칙).
        공연·부 페이지는 빌드 때 미리 만들어지므로 실제로는 기다림 없이 바로 보입니다.
      */}
      <Suspense>
        {params.then(({ show, part }) => (
          <PartContent showParam={show} partParam={part} />
        ))}
      </Suspense>
    </main>
  );
}

function PartContent({ showParam, partParam }: { showParam: string; partParam: string }) {
  const show = getShow(showParam);
  const part = show && getPart(show, partParam);
  if (!show || !part) notFound();

  return (
    <>
      <BackLink href={showHref(show)} label="공연 정보" />

      <SetlistHeading partTitle={part.title} subtitle={show.title || `${showDay(show)} · ${show.venue}`} />

      <SongList songs={part.songs} />

      {/* 앵콜 곡 (data 의 encore). 번호 대신 E 로 표시하고, 비어 있으면 나오지 않습니다. */}
      {part.encore && part.encore.length > 0 && (
        <section aria-labelledby="encore-heading" className="mt-14">
          <h2
            id="encore-heading"
            className="text-glow mb-5 text-center font-display text-[32px] font-extrabold leading-none tracking-[0.04em] text-primary"
          >
            ENCORE
          </h2>
          <SongList songs={part.encore} marker="E" />
        </section>
      )}
    </>
  );
}
