// 1번 공연 정보와 셋리스트 (자리만 만들어 둔 상태). 공연 정보와 곡을 채워 넣으세요.
// 형식은 2.ts 와 같습니다.
//
// 곡 하나의 형식:
//   { title: "곡 제목", artist: "원곡자", note: "멤버 포지션 등" }
//   - artist : 곡 제목 아래에 표시. 비워두면("") 안 보임
//   - note   : 원곡자 아래 작은 글씨로 표시. 비워두면("") 안 보임
//              줄을 나누려면 \n 을 넣으세요. 예) "보컬 OOO\n기타 OOO · 베이스 OOO"
//
// 앵콜 곡: 마지막 부의 encore: [ ] 안에 곡을 같은 형식으로 넣으세요.
//   그 부의 셋리스트 페이지 맨 아래에 "ENCORE" 구역으로 따로 보입니다 (번호 자리에 E).
//   보통 한 곡이지만, 여러 곡을 넣으면 입력한 순서대로 모두 E 로 표시됩니다.
//   비워두면([]) 앵콜 구역이 나오지 않습니다.

import type { Show } from "../types";

const show: Show = {
  id: 1,
  title: "",
  // TODO: 실제 공연 일시·장소로 바꾸세요. 날짜는 맨 앞 공백 전까지("0000.00.00")가 목록에 표시됩니다.
  date: "2026.03.28 (토) 19:00",
  venue: "퍼플노이즈라이브홀",
  // 후기 이벤트가 없던 공연: 후기 페이지와 후기 버튼을 만들지 않습니다.
  reviews: "none",
  sections: [
    {
      title: "1부",
      songs: [
        { title: "Love Wins All", artist: "아이유", note: "" },
        { title: "Inner Child", artist: "홍석환", note: "" },
        { title: "사랑이라는 이유로", artist: "원곡자", note: "" },
        { title: "Reminiscent", artist: "김창덕", note: "" },
        { title: "Open Arms", artist: "원곡자", note: "" },
        { title: "First Sip", artist: "이윤태", note: "" },
        { title: "Love Affair", artist: "원곡자", note: "" },
        { title: "반드시 행복!", artist: "임한비", note: "" },
        { title: "WHERE IS MY HUSBAND!", artist: "원곡자", note: "" },
      ],
    },
    {
      title: "2부",
      songs: [
        { title: "Molasses", artist: "원곡자", note: "" },
        { title: "Sunday Morning", artist: "원곡자", note: "" },
        { title: "사랑이라 했던 말 속에서", artist: "원곡자", note: "" },
        { title: "염라", artist: "원곡자", note: "" },
        { title: "S.A.D.", artist: "The Volunteers", note: "" },
        { title: "재즈카페", artist: "원곡자", note: "" },
        { title: "Church", artist: "원곡자", note: "" },
        { title: "Love Theory", artist: "원곡자", note: "" },
        { title: "Groove in Paradise", artist: "김창덕", note: "" },
      ],
      // 앵콜 곡 (위 설명 참고). 예) { title: "곡 제목", artist: "원곡자", note: "" },
      encore: [],
    },
  ],
};

export default show;
