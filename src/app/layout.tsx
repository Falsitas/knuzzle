import type { Metadata, Viewport } from "next";
import { Unbounded } from "next/font/google";
import localFont from "next/font/local";
import { SiteFooter } from "@/components/site-footer";
import { SiteNav } from "@/components/site-nav";
import { cn } from "@/lib/utils";
// 본문 폰트 Pretendard (npm 패키지 pretendard). 한글은 글자 범위별로 나뉜 파일 중
// 페이지에 실제로 쓰인 것만 받습니다. 영문·숫자 모양은 Inter 와 같습니다.
import "pretendard/dist/web/variable/pretendardvariable-dynamic-subset.css";
import "./globals.css";

/*
 * 사이트 폰트 3종 (글꼴 지정은 globals.css 의 @theme 에서)
 * - Pretendard     : 본문, 설명, 입력칸 (font-sans, 기본값)
 * - G마켓 산스 Bold : 한글 제목 (font-heading)
 * - Unbounded      : 영문·숫자 제목, 버튼, 번호 (font-display). 한글이 섞이면 한글만 G마켓 산스로 보입니다.
 *
 * next/font 는 빌드할 때 폰트 파일을 내려받아 이 사이트에 함께 넣어 배포합니다.
 */
/*
 * G마켓 산스: G마켓 공식 배포 파일(corp.gmarket.com/fonts)의 Bold TTF 를 글자는 그대로 두고 woff2 로만 압축했습니다.
 * SIL Open Font License 1.1 이라 사이트에 넣어 써도 되고, 라이선스 전문은 같은 폴더의 LICENSE.txt 에 있습니다.
 * 한글 11,172자가 모두 들어 있어 파일이 커서(약 590KB) 미리 받지 않고(preload: false),
 * 제목이 있는 페이지에서 처음 한 번만 받은 뒤에는 브라우저에 저장된 것을 씁니다.
 */
const gmarketSans = localFont({
  src: "../fonts/gmarket-sans/GmarketSansBold.woff2",
  weight: "700",
  preload: false,
  variable: "--font-gmarket-sans",
});
const unbounded = Unbounded({ subsets: ["latin"], variable: "--font-unbounded" });

// 하위 페이지의 title 뒤에 " · KNUZZLE" 이 붙습니다 (예: "1부 셋리스트 · … · KNUZZLE").
export const metadata: Metadata = {
  title: { default: "KNUZZLE", template: "%s · KNUZZLE" },
  description: "밴드 너즐 KNUZZLE",
};

export const viewport: Viewport = {
  themeColor: "#000000",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // suppressHydrationWarning: Grammarly 같은 브라우저 확장이 <html>/<body> 에 몰래 붙이는
    // 속성(data-gr-ext-installed 등) 때문에 생기는 하이드레이션 경고를 무시합니다.
    // 이 태그 자체의 속성 차이에만 적용되고, 안쪽 페이지 내용의 불일치는 그대로 잡아냅니다.
    <html
      lang="ko"
      className={cn("dark h-full antialiased", gmarketSans.variable, unbounded.variable)}
      suppressHydrationWarning
    >
      <body className="min-h-full font-sans" suppressHydrationWarning>
        <SiteNav />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
