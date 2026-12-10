import { shows } from "./data";
import type { Show } from "./types";

/** URL 의 slug 로 공연을 찾습니다. 없으면 null. */
export function getShow(slug: string): Show | null {
  return shows.find((s) => s.slug === slug) ?? null;
}

/** 공연 페이지 주소: /shows/<slug> */
export function showHref(show: Show): string {
  return `/shows/${show.slug}`;
}

/** 후기 페이지 주소: /shows/<slug>/reviews */
export function reviewsHref(show: Show): string {
  return `${showHref(show)}/reviews`;
}

/** "2026.12.05 (토) 19:00" → "2026.12.05" */
export function showDay(show: Show): string {
  return show.date.split(" ")[0];
}

/** 탭 제목 등에 쓰는 공연 이름. 제목이 비어 있으면 "날짜 장소" */
export function showLabel(show: Show): string {
  return show.title || `${showDay(show)} ${show.venue}`;
}

/** 후기 DB(comments.page_slug)에 쓰는 이름 */
export function commentsSlugOf(show: Show): string {
  return show.commentsSlug ?? show.slug;
}
