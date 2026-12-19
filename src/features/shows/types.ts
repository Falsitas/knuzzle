import type { SetlistSection } from "@/features/setlist/types";

export type ReviewsStatus = "open" | "closed" | "none";

/** 공연 하나. data/ 폴더에 공연마다 파일 하나씩 둡니다. */
export type Show = {
  /** 공연 번호. 1번부터 1씩 늘려서 붙이고, 주소로 쓰입니다: /shows/<id> */
  id: number;
  /**
   * 후기 DB(comments.page_slug)에 저장할 때 쓰는 이름 (선택). 없으면 "show-<id>" 를 씁니다.
   * 이미 다른 이름으로 후기가 쌓인 공연만 지정하세요.
   */
  commentsSlug?: string;
  /** 공연 제목. 비워두면("") 제목 줄이 나오지 않고, 탭 제목에는 날짜·장소가 대신 쓰입니다 */
  title: string;
  /** 표시용 일시. 맨 앞 공백 전까지(예: "2026.12.05")를 날짜로 씁니다 */
  date: string;
  venue: string;
  /**
   * 공연 후기 상태 (/shows/<id>/reviews 페이지와 공연·셋리스트 페이지의 후기 버튼)
   * - "open"   : 후기 이벤트 진행 중. "공연 후기 EVENT" 버튼, 작성 폼 + 남겨진 후기 목록
   * - "closed" : 이벤트 끝남. "공연 후기 보기" 버튼, 남겨진 후기 목록만 (새 후기는 받지 않음)
   * - "none"   : 후기 이벤트가 없던 공연. 후기 페이지·버튼 없음
   */
  reviews: ReviewsStatus;
  /** 1부, 2부… 순서대로 /shows/<id>/setlist/1, /2 … 페이지가 만들어집니다 */
  sections: SetlistSection[];
};
