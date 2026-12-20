import type { Show } from "@/features/shows/types";
import { showHref } from "@/features/shows/queries";

/**
 * 공연 data 의 sections 순서대로 1부, 2부… 페이지(/shows/<id>/setlist/1, /2…)가 만들어집니다.
 * 섹션을 추가하면 페이지도 자동으로 늘어납니다.
 */
export function getParts(show: Show) {
  return show.sections.map((section, i) => ({
    number: i + 1,
    href: `${showHref(show)}/setlist/${i + 1}`,
    ...section,
  }));
}

export type Part = ReturnType<typeof getParts>[number];

/** URL 의 "1", "2" 를 해당 부로 바꿉니다. 없는 번호면 null. */
export function getPart(show: Show, param: string): Part | null {
  const n = Number(param);
  return getParts(show).find((p) => p.number === n) ?? null;
}

/** "기억에 남는 곡" 추천 목록 (모든 부의 곡 + 앵콜 곡, 중복 제거) */
export function getSongTitles(show: Show): string[] {
  const songs = show.sections.flatMap((s) => [...s.songs, ...(s.encore ?? [])]);
  return [...new Set(songs.map((song) => song.title))];
}
