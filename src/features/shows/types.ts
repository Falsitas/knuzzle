import type { SetlistSection } from "@/features/setlist/types";

/** 공연 하나. data/ 폴더에 공연마다 파일 하나씩 둡니다. */
export type Show = {
  /** 주소에 쓰이는 이름: /shows/<slug>. 영문 소문자·숫자·하이픈만 (예: "2026-12-05") */
  slug: string;
  /**
   * 후기 DB(comments.page_slug)에 저장할 때 쓰는 이름 (선택). 없으면 slug 를 씁니다.
   * 이미 다른 이름으로 후기가 쌓인 공연만 지정하세요.
   */
  commentsSlug?: string;
  /** 공연 제목. 비워두면("") 제목 줄이 나오지 않고, 탭 제목에는 날짜·장소가 대신 쓰입니다 */
  title: string;
  /** 표시용 일시. 맨 앞 공백 전까지(예: "2026.12.05")를 날짜로 씁니다 */
  date: string;
  venue: string;
  /** 1부, 2부… 순서대로 /shows/<slug>/setlist/1, /2 … 페이지가 만들어집니다 */
  sections: SetlistSection[];
};
