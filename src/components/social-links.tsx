import type { CSSProperties, ReactNode, SVGProps } from "react";
import { socialLinks } from "@/config/social-links";
import { cn } from "@/lib/utils";

/**
 * 대문의 SNS 프로필 버튼 (인스타그램, 유튜브).
 * 주소는 src/config/social-links.ts 에서 관리합니다. 이 파일에는 버튼 모양·색만 있습니다.
 *
 * 모양: 검은 알약 버튼 + 브랜드 색 그라데이션 테두리가 천천히 돌고, 뒤로 같은 색 빛이 번집니다.
 * 마우스를 올리면(모바일은 누르면) 빛이 밝아지고 빛줄기가 한 번 스쳐 지나갑니다.
 * 애니메이션은 globals.css 의 .social-link 에 있고, "동작 줄이기" 설정에서는 멈춰 있습니다.
 */
type SocialButton = {
  /** src/config/social-links.ts 의 이름 */
  key: keyof typeof socialLinks;
  label: string;
  Icon: (props: SVGProps<SVGSVGElement>) => ReactNode;
  /** 테두리·빛 그라데이션 색 */
  colors: string;
};

const BUTTONS: SocialButton[] = [
  {
    key: "instagram",
    label: "Instagram",
    Icon: InstagramIcon,
    colors: "#feda75, #fa7e1e, #d62976, #962fbf, #4f5bd5, #feda75",
  },
  {
    key: "youtube",
    label: "YouTube",
    Icon: YouTubeIcon,
    colors: "#ff0033, #ff7a1a, #ffb27a, #ff7a1a, #ff0033",
  },
];

export function SocialLinks({ className }: { className?: string }) {
  // 주소가 비어 있는 버튼은 빼고, 남은 개수만큼 칸을 나눕니다
  const buttons = BUTTONS.flatMap((b) => (socialLinks[b.key] ? [{ ...b, href: socialLinks[b.key] }] : []));
  if (buttons.length === 0) return null;

  return (
    <ul className={cn("grid gap-3", buttons.length > 1 ? "grid-cols-2" : "grid-cols-1", className)}>
      {buttons.map(({ key, href, label, Icon, colors }) => (
        <li key={key}>
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${label} (새 창)`}
            // --social-colors: 테두리·빛 그라데이션 색 (globals.css 의 .social-link 가 사용)
            style={{ "--social-colors": colors } as CSSProperties}
            className="social-link group relative isolate block rounded-full p-[1.5px] outline-none transition-transform duration-300 hover:-translate-y-0.5 active:scale-[0.97] focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            {/* 뒤로 번지는 빛 */}
            <span
              aria-hidden="true"
              className="social-link__glow absolute inset-0 -z-10 rounded-full opacity-45 blur-lg transition-opacity duration-300 group-hover:opacity-90 group-focus-visible:opacity-90"
            />
            <span className="relative flex items-center justify-center gap-2.5 overflow-hidden rounded-full bg-black px-4 py-3.5 transition-colors duration-300 group-hover:bg-black/75">
              <Icon aria-hidden="true" className="size-5 shrink-0 transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6" />
              <span className="text-base font-bold tracking-wide">{label}</span>
              {/* 마우스를 올리면 스쳐 지나가는 빛줄기 */}
              <span aria-hidden="true" className="social-link__shine pointer-events-none absolute inset-y-0 -left-1/2 w-1/2" />
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}

function InstagramIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" {...props}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" />
    </svg>
  );
}

function YouTubeIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" {...props}>
      <rect x="2" y="5" width="20" height="14" rx="4" />
      <path d="M10 9.2v5.6l4.8-2.8z" fill="currentColor" />
    </svg>
  );
}
