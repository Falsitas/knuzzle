import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "소개",
};

/** 소개 페이지 (내용은 추후 채울 예정) */
export default function AboutPage() {
  return (
    <main className="mx-auto w-full max-w-md px-5 pb-16 pt-20">
      <p className="text-2xl font-semibold">안녕하세요</p>
    </main>
  );
}
