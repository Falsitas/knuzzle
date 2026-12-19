"use client";

import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

/** 사이드 바 메뉴 항목. 항목을 늘리려면 여기에 추가하세요. */
const NAV_ITEMS = [
  { href: "/", label: "대문" },
  // 소개 페이지(/about)는 내용을 채울 때까지 메뉴에서 숨겨 둡니다. 다시 보이려면 아래 줄의 // 를 지우세요.
  // { href: "/about", label: "소개" },
  { href: "/shows", label: "공연" },
] as const;

const PANEL_ID = "site-nav-panel";

/**
 * 모든 페이지 오른쪽 위의 햄버거 버튼 + 오른쪽에서 열리는 사이드 바 (layout.tsx).
 * 닫기: X 버튼, 어두운 바깥 부분 클릭, Esc 키, 메뉴 항목 클릭.
 */
export function SiteNav() {
  const [open, setOpen] = useState(false);

  // 열려 있는 동안: Esc 로 닫기 + 뒤 페이지 스크롤 막기
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <>
      <button
        type="button"
        aria-label="메뉴 열기"
        aria-expanded={open}
        aria-controls={PANEL_ID}
        onClick={() => setOpen(true)}
        className="fixed right-3 top-3 z-40 flex size-11 items-center justify-center rounded-full bg-black/60 text-foreground outline-none transition-colors hover:text-primary focus-visible:ring-2 focus-visible:ring-ring"
      >
        <Menu aria-hidden="true" className="size-6" />
      </button>

      {/* 바깥 어두운 부분: 누르면 닫힘 */}
      <div
        aria-hidden="true"
        onClick={close}
        className={cn(
          "fixed inset-0 z-40 bg-black/70 transition-opacity duration-300",
          open ? "opacity-100" : "pointer-events-none opacity-0",
        )}
      />

      {/* 닫혀 있을 때는 inert: 화면 밖에 있는 링크로 Tab 이동·스크린리더 읽기가 되지 않게 */}
      <aside
        id={PANEL_ID}
        inert={!open}
        className={cn(
          "fixed inset-y-0 right-0 z-50 flex w-64 max-w-[80vw] flex-col border-l bg-sidebar text-sidebar-foreground transition-transform duration-300 ease-out motion-reduce:transition-none",
          open ? "translate-x-0" : "translate-x-full",
        )}
      >
        <div className="flex justify-end p-3">
          <button
            type="button"
            aria-label="메뉴 닫기"
            onClick={close}
            className="flex size-11 items-center justify-center rounded-full outline-none transition-colors hover:text-primary focus-visible:ring-2 focus-visible:ring-ring"
          >
            <X aria-hidden="true" className="size-6" />
          </button>
        </div>
        <nav aria-label="사이트 메뉴">
          {/* 현재 주소는 usePathname 으로 읽으므로 Suspense 로 감쌉니다 (Cache Components 규칙).
              주소를 아직 모를 때는 강조 없이 같은 메뉴를 보여줍니다. */}
          <Suspense fallback={<NavLinks pathname={null} onNavigate={close} />}>
            <CurrentNavLinks onNavigate={close} />
          </Suspense>
        </nav>
      </aside>
    </>
  );
}

function CurrentNavLinks({ onNavigate }: { onNavigate: () => void }) {
  return <NavLinks pathname={usePathname()} onNavigate={onNavigate} />;
}

function NavLinks({ pathname, onNavigate }: { pathname: string | null; onNavigate: () => void }) {
  return (
    <ul className="flex flex-col px-3">
      {NAV_ITEMS.map((item) => {
        // "/" 는 정확히 같을 때만, 나머지는 하위 주소까지 (예: /shows/2 → 공연)
        const active =
          pathname !== null &&
          (item.href === "/" ? pathname === "/" : pathname === item.href || pathname.startsWith(`${item.href}/`));
        return (
          <li key={item.href}>
            <Link
              href={item.href}
              onClick={onNavigate}
              aria-current={active ? "page" : undefined}
              className={cn(
                "block rounded-lg px-4 py-3 text-lg font-semibold outline-none transition-colors hover:bg-sidebar-accent focus-visible:ring-2 focus-visible:ring-ring",
                active ? "text-primary" : "text-sidebar-foreground",
              )}
            >
              {item.label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
