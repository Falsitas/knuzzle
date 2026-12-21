import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";
import logo from "../../public/knuzzle_logo.png";

/**
 * 밴드 로고 (public/knuzzle_logo.png, 2000×1000). 크리스마스 버전은 public/knuzzle_logo_christmas.png.
 * 정적 import 라서 크기는 자동으로 잡히고, next/image 가 기기에 맞는 크기로 줄여서 보냅니다.
 *
 * 로고 이미지에 검은 배경이 있어서, mix-blend-lighten 으로 검은 부분이 뒤 배경에
 * 자연스럽게 섞이게 합니다 (배경과 색이 조금 달라도 네모 테두리가 보이지 않음).
 *
 * 누르면 홈(/)으로 갑니다. 홈 페이지에서는 자기 자신으로 가는 링크가 되지 않게 linkHome={false} 로 씁니다.
 */
export function Logo({ className, linkHome = true }: { className?: string; linkHome?: boolean }) {
  const image = (
    <Image
      src={logo}
      alt="너즐 BAND KNUZZLE"
      priority
      sizes="(max-width: 448px) 100vw, 448px"
      className={cn("mix-blend-lighten", className)}
    />
  );
  if (!linkHome) return image;

  return (
    <Link
      href="/"
      aria-label="홈으로 가기 (너즐 BAND KNUZZLE)"
      className="block w-full rounded-2xl outline-none transition-opacity active:opacity-80 focus-visible:ring-2 focus-visible:ring-ring"
    >
      {image}
    </Link>
  );
}
