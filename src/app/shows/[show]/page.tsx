import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Music, Music2 } from "lucide-react";
import { BackLink } from "@/components/back-link";
import { Logo } from "@/components/logo";
import { NavCard } from "@/components/nav-card";
import { ReviewsCard } from "@/features/comments/components/reviews-card";
import { getParts } from "@/features/setlist/parts";
import { shows } from "@/features/shows/data";
import { getShow, showLabel } from "@/features/shows/queries";

// 부마다 번갈아 쓰는 음표 아이콘 (1부 ♫, 2부 ♪ …)
const partIcons = [Music, Music2];

// data 에 있는 공연 페이지를 빌드 시점에 미리 만들어 둡니다.
export function generateStaticParams() {
  return shows.map((s) => ({ show: String(s.id) }));
}

export async function generateMetadata({ params }: PageProps<"/shows/[show]">): Promise<Metadata> {
  const show = getShow((await params).show);
  if (!show) return {};
  return { title: showLabel(show), description: `${show.date} · ${show.venue}` };
}

/** 공연 페이지: 로고 + 공연 정보 + 셋리스트·후기(후기가 있는 공연만)로 가는 링크 */
export default function ShowPage({ params }: PageProps<"/shows/[show]">) {
  return (
    <main className="mx-auto w-full max-w-md px-5 pb-16 pt-6">
      <BackLink href="/shows" label="공연 목록" />
      {/* URL 값(params)은 Suspense 안에서 읽습니다 (Cache Components 규칙). */}
      <Suspense>
        {params.then(({ show }) => (
          <ShowContent param={show} />
        ))}
      </Suspense>
    </main>
  );
}

function ShowContent({ param }: { param: string }) {
  const show = getShow(param);
  if (!show) notFound();

  return (
    <div className="flex flex-col items-center pt-4 text-center">
      <Logo className="h-auto w-full" />

      {show.title && (
        <h1 className="mt-8 font-heading text-4xl font-semibold leading-tight">{show.title}</h1>
      )}
      <p className="mt-3 text-sm text-muted-foreground">{show.date}</p>
      <p className="text-sm text-muted-foreground">{show.venue}</p>

      <nav aria-label="공연 페이지 이동" className="mt-12 flex w-full flex-col gap-4">
        {getParts(show).map((part, i) => (
          <NavCard
            key={part.href}
            href={part.href}
            icon={partIcons[i % partIcons.length]}
            title={`${part.title} SETLIST`}
            description={part.description ?? `${part.title} 공연곡 확인하기`}
          />
        ))}
        <ReviewsCard show={show} />
      </nav>
    </div>
  );
}
