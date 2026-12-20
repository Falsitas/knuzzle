import type { CSSProperties, ReactNode, SVGProps } from "react";
import { socialLinks } from "@/config/social-links";
import { cn } from "@/lib/utils";

/**
 * 홈의 SNS 프로필 버튼 (인스타그램, 유튜브).
 * 주소는 src/config/social-links.ts 에서 관리합니다. 이 파일에는 버튼 모양·색만 있습니다.
 *
 * 모양: 검은 알약 버튼 + 브랜드 색 그라데이션 테두리가 천천히 돌고, 뒤로 같은 색 빛이 번집니다.
 * 마우스를 올리면(모바일은 누르면) 빛이 밝아지고 빛줄기가 한 번 스쳐 지나갑니다.
 * 모양은 globals.css 의 .neon (사이트 모든 버튼 공통)이고, "동작 줄이기" 설정에서는 멈춰 있습니다.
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
  // 주소가 비어 있는 버튼은 빼고, 모바일에서 누르기 쉽게 한 줄에 하나씩 크게 쌓습니다
  const buttons = BUTTONS.flatMap((b) => (socialLinks[b.key] ? [{ ...b, href: socialLinks[b.key] }] : []));
  if (buttons.length === 0) return null;

  return (
    <ul className={cn("flex flex-col gap-4", className)}>
      {buttons.map(({ key, href, label, Icon, colors }) => (
        <li key={key}>
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${label} (새 창)`}
            // --neon-colors: 테두리·빛 그라데이션 색 (globals.css 의 .neon 이 사용)
            style={{ "--neon-colors": colors } as CSSProperties}
            className="neon neon-spin group rounded-full outline-none transition-transform duration-300 hover:-translate-y-0.5 active:scale-[0.97] focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            <span className="neon-inner flex min-h-16 items-center justify-center gap-3 px-5 py-4">
              <Icon aria-hidden="true" className="size-6 shrink-0 transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6" />
              <span className="font-display text-base font-semibold tracking-[0.02em]">{label}</span>
              {/* 마우스를 올리면 스쳐 지나가는 빛줄기 */}
              <span aria-hidden="true" className="neon-shine" />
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
