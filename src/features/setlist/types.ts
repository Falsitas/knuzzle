export type Song = {
  title: string;
  /** 원곡자 (선택). 곡 제목 아래에 표시 */
  artist?: string;
  /** 멤버 포지션·특이사항 등 (선택). 곡 제목 아래에 작게 표시, \n 으로 줄바꿈 */
  note?: string;
};

export type SetlistSection = {
  title: string;
  /** 공연 페이지 버튼에 보일 설명 (선택). 없으면 "1부 공연곡 확인하기" 처럼 표시 */
  description?: string;
  songs: Song[];
  /**
   * 앵콜 곡 (선택, 기록용). 셋리스트 화면에는 보이지 않고,
   * 후기 작성 때 "기억에 남는 곡" 추천 목록에만 들어갑니다. 보통 마지막 부에만 넣습니다.
   */
  encore?: Song[];
};
