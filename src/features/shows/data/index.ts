import type { Show } from "../types";
import show1 from "./1";
import show2 from "./2";

/**
 * 사이트에 나오는 모든 공연. 파일 이름과 id 를 공연 번호로 맞춰 두세요 (1.ts → id: 1).
 * 공연 목록에는 번호가 큰(최근) 공연부터 보입니다. 넣는 순서는 상관없습니다.
 * 공연을 추가하면 /shows/<id> 아래 페이지가 빌드 때 자동으로 만들어집니다.
 */
const allShows: Show[] = [show1, show2];

// 번호를 잘못 붙이면(0 이하, 소수, 중복) 빌드·개발 서버에서 바로 알 수 있게 막습니다.
const seen = new Set<number>();
for (const show of allShows) {
  if (!Number.isInteger(show.id) || show.id < 1) {
    throw new Error(`공연 id 는 1 이상의 정수여야 해요: ${show.id}`);
  }
  if (seen.has(show.id)) throw new Error(`공연 id 가 겹쳐요: ${show.id}`);
  seen.add(show.id);
}

export const shows: Show[] = allShows.toSorted((a, b) => b.id - a.id);
