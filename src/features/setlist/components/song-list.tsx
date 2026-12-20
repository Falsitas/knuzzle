import type { Song } from "../types";

/**
 * 한 부의 곡 목록. 번호는 1부터 시작합니다 (01, 02 …).
 * marker 를 주면 번호 대신 모든 곡에 그 글자를 표시합니다 (앵콜: "E"). 곡은 입력된 순서대로 보입니다.
 * 공연장에서 휴대폰으로 보기 쉽게 글씨를 크게, 곡 사이 간격을 넉넉하게 둡니다.
 */
export function SongList({ songs, marker }: { songs: Song[]; marker?: string }) {
  // 곡을 아직 채우지 않은 부 (data 의 songs 가 빈 배열)
  if (songs.length === 0) {
    return <p className="py-10 text-center text-base text-muted-foreground">셋리스트 준비 중이에요.</p>;
  }

  return (
    <ol className="border-t border-border">
      {songs.map((song, i) => (
        <li key={`${i}-${song.title}`} className="flex gap-4 border-b border-border py-4">
          <span className="w-8 shrink-0 pt-0.5 font-display text-base font-semibold leading-snug text-primary">
            {marker ?? String(i + 1).padStart(2, "0")}
          </span>
          <span className="min-w-0 flex-1 break-keep">
            <span className="block text-[21px] font-bold leading-snug">{song.title}</span>
            {song.artist && (
              <span className="mt-1 block text-base leading-snug text-foreground/70">{song.artist}</span>
            )}
            {/* note 에 \n 을 넣으면 줄이 나뉩니다 (멤버 포지션 여러 줄 등) */}
            {song.note && (
              <span className="mt-1 block whitespace-pre-line text-[15px] leading-snug text-muted-foreground">
                {song.note}
              </span>
            )}
          </span>
        </li>
      ))}
    </ol>
  );
}
