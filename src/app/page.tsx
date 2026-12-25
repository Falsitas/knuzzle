import { Logo } from "@/components/logo";
import { PastShowsButton } from "@/components/past-shows-button";
import { SocialLinks } from "@/components/social-links";

/**
 * 홈: 로고, 지난공연보기 버튼(/shows), SNS 프로필 버튼(인스타그램·유튜브)을 가운데에 둡니다. 다른 페이지로는 오른쪽 위 메뉴(사이드 바)로 이동하고,
 * 푸터는 layout.tsx 에서 모든 페이지에 붙습니다.
 */
export default function HomePage() {
  return (
    <main className="mx-auto flex min-h-[80svh] w-full max-w-md flex-col items-center justify-center px-5 py-16">
      <h1 className="w-full">
        <Logo className="h-auto w-full" linkHome={false} />
      </h1>
      <PastShowsButton className="mt-10" />
      <SocialLinks className="mt-6 w-full" />
    </main>
  );
}
