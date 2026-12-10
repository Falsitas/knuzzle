import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  // 셋리스트 사이트 시절 주소(QR 코드 등)를 공연 하위 주소로 보냅니다.
  // 2026-12-05 는 src/features/shows/data/2026-12-05.ts 의 slug 입니다.
  redirects() {
    return [
      { source: "/setlist/:part", destination: "/shows/2026-12-05/setlist/:part", permanent: false },
      { source: "/reviews", destination: "/shows/2026-12-05/reviews", permanent: false },
    ];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
