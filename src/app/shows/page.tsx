import type { Metadata } from "next";
import { Logo } from "@/components/logo";
import { ShowList } from "@/features/shows/components/show-list";
import { shows } from "@/features/shows/data";

export const metadata: Metadata = {
  title: "공연",
};

/** 전체 공연 목록: 로고 + 공연 카드 (최신순, data/index.ts 의 순서) */
export default function ShowsPage() {
  return (
    <main className="mx-auto flex w-full max-w-md flex-col items-center px-5 pb-16 pt-16 text-center">
      <Logo className="h-auto w-full" />

      <section aria-labelledby="shows-heading" className="mt-11 w-full">
        <p aria-hidden="true" className="font-display text-[11px] font-semibold tracking-[0.32em] text-primary">
          SHOWS
        </p>
        <h2 id="shows-heading" className="mb-6 mt-2 font-heading text-3xl">
          공연
        </h2>
        <ShowList shows={shows} />
      </section>
    </main>
  );
}
