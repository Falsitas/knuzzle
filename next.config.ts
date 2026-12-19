import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  // 셋리스트 사이트 시절 주소(QR 코드 등)를 공연 하위 주소로 보냅니다.
  // 2 는 2026.12.05 공연의 번호입니다 (src/features/shows/data/2.ts 의 id).
  redirects() {
    return [
      { source: "/setlist/:part", destination: "/shows/2/setlist/:part", permanent: false },
      { source: "/reviews", destination: "/shows/2/reviews", permanent: false },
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
