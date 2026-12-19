/**
 * 사이트에 나오는 SNS 프로필 주소 (대문의 인스타그램·유튜브 버튼).
 * 주소만 이 파일에서 바꾸면 됩니다. 버튼 모양·색은 src/components/social-links.tsx 에 있습니다.
 *
 * 비워두면("") 그 버튼은 보이지 않습니다.
 */
export const socialLinks = {
  // TODO: 실제 인스타그램 프로필 주소로 바꾸세요 (예: "https://www.instagram.com/<아이디>/")
  instagram: "https://www.instagram.com/bandknuzzle/",
  // TODO: 실제 유튜브 채널 주소로 바꾸세요 (예: "https://www.youtube.com/@<핸들>")
  youtube: "https://www.youtube.com/@bandknuzzle",
} satisfies Record<string, string>;
