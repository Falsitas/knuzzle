/** 셋리스트 페이지의 "1부 / SETLIST" 제목 */
export function SetlistHeading({ partTitle, subtitle }: { partTitle: string; subtitle?: string }) {
  return (
    <header className="mb-6 mt-2 text-center">
      <p className="font-heading text-[26px]">{partTitle}</p>
      {/* 폭이 넓은 폰트라 좁은 폰(320px)에서도 잘리지 않게 화면 폭에 맞춰 크기 조절 */}
      <h1 className="text-glow font-display text-[clamp(2.25rem,12vw,3rem)] font-extrabold leading-[1.05] tracking-[0.01em] text-primary">
        SETLIST
      </h1>
      {subtitle && <p className="mt-2.5 text-[13px] font-medium text-muted-foreground">{subtitle}</p>}
    </header>
  );
}
