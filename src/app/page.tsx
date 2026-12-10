import Link from "next/link";
import { Logo } from "@/components/logo";
import { ShowList } from "@/features/shows/components/show-list";
import { shows } from "@/features/shows/data";

// 메인에 보여줄 최근 공연 수 (나머지는 /shows 에서)
const RECENT_SHOWS = 3;

/**
 * 사이트 메인 (뼈대).
 * 섹션을 늘릴 때는 src/features/<기능>/ 을 만들고 여기에는 컴포넌트만 조립해 넣으세요.
 */
export default function HomePage() {
  return (
    <main className="mx-auto flex w-full max-w-md flex-col items-center px-5 pb-16 pt-16 text-center">
      <Logo className="h-auto w-full" />

      <section aria-labelledby="shows-heading" className="mt-14 w-full">
        <div className="mb-4 flex items-baseline justify-between">
          <h2 id="shows-heading" className="text-2xl font-bold">
            공연
          </h2>
          {shows.length > RECENT_SHOWS && (
            <Link href="/shows" className="text-sm text-primary hover:underline">
              전체 보기
            </Link>
          )}
        </div>
        <ShowList shows={shows.slice(0, RECENT_SHOWS)} />
      </section>
    </main>
  );
}
