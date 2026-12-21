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
//   기록용 칸이라 셋리스트 화면에는 보이지 않습니다.
//   후기 작성 때 "기억에 남는 곡" 추천 목록에만 들어갑니다. 비워둬도([]) 됩니다.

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
        { title: "사랑이라는 이유로", artist: "김광석", note: "" },
        { title: "Reminiscent", artist: "김창덕", note: "" },
        { title: "Open Arms", artist: "Journey", note: "" },
        { title: "First Sip", artist: "이윤태", note: "" },
        { title: "Love Affair", artist: "UMI", note: "" },
        { title: "반드시 행복!", artist: "임한비", note: "" },
        { title: "WHERE IS MY HUSBAND!", artist: "Raye", note: "" },
      ],
    },
    {
      title: "2부",
      songs: [
        { title: "Molasses", artist: "Hiatus Kaiyote", note: "V 석상은 G 김재호 B 최우영 D 이강현 K 최시현 김도훈" },
        { title: "Sunday Morning", artist: "Maroon 5", note: "V 이윤태 G 이승현 김재호 B 조아현 D 이강현 K 최시현 김도훈" },
        { title: "사랑이라 했던 말 속에서", artist: "캔트비블루", note: "V 홍석환 G 김재호 이승현 B 조아현 D 박성준 K 김도훈" },
        { title: "염라", artist: "달의하루", note: "V 김채윤 G 김재호 B 조아현 D 이강현 K 김도훈 최시현" },
        { title: "S.A.D.", artist: "The Volunteers", note: "V 김성아 G 김재호 이승현 B 조아현 D 이강현 K 김도훈" },
        { title: "재즈카페", artist: "자우림", note: "V 임한비 G 이승현 김재호 B 조아현 D 이강현 K 김도훈 최시현" },
        { title: "Church", artist: "Samm Henshaw", note: "V 배재현 G 이승현 B 최우영 D 박성준 K 김도훈" },
        { title: "Love Theory", artist: "Kirk Franklin", note: "V 단체 G 김재호 B 최우영 D 박성준 K 최시현" },
        { title: "Groove in Paradise", artist: "김창덕", note: "V 김창덕 G 이승현 B 최우영 D 박성준 K 김도훈" },
      ],
      // 앵콜 곡 (위 설명 참고). 예) { title: "곡 제목", artist: "원곡자", note: "" },
      encore: [
        { title: "멸종위기사랑", artist: "이찬혁", note: "" }
      ],
    },
  ],
};

export default show;
