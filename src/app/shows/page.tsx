import type { Metadata } from "next";
import { BackLink } from "@/components/back-link";
import { PageHeader } from "@/components/page-header";
import { ShowList } from "@/features/shows/components/show-list";
import { shows } from "@/features/shows/data";

export const metadata: Metadata = {
  title: "공연",
};

/** 전체 공연 목록 (최신순, data/index.ts 의 순서) */
export default function ShowsPage() {
  return (
    <main className="mx-auto w-full max-w-md px-5 pb-16 pt-6">
      <BackLink />
      <PageHeader eyebrow="SHOWS" title="공연" />
      <ShowList shows={shows} />
    </main>
  );
}
