import Link from "next/link";
import { auth } from "@/auth";
import { getProfile } from "@/lib/profile";

const NAV = [
  { href: "/", label: "이력" },
  { href: "/#projects", label: "프로젝트" },
  { href: "/study", label: "공부 기록" },
  { href: "/#timeline", label: "활동" },
  { href: "/guestbook", label: "방명록" },
];

// 모든 페이지 상단에 붙는 공통 내비게이션 (app/layout.tsx에서 렌더)
// 관리자로 로그인했을 때만 "관리" 메뉴가 보입니다 (진짜 보호는 proxy.ts와 requireAdmin이 합니다).
export async function SiteHeader() {
  const [profile, session] = await Promise.all([getProfile(), auth()]);

  return (
    <header className="no-print sticky top-0 z-50 border-b border-hairline bg-canvas/90 backdrop-blur">
      <div className="mx-auto flex h-12 max-w-4xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link href="/" className="flex shrink-0 items-center gap-2 text-sm font-semibold text-ink">
          <span className="grid size-6 place-items-center rounded bg-ink text-[11px] font-bold text-canvas">
            {profile.name.slice(0, 1)}
          </span>
          <span className="hidden sm:inline">{profile.name}</span>
        </Link>
        <nav className="flex items-center gap-0.5 overflow-x-auto text-sm text-mute [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} className="shrink-0 rounded px-2 py-1 transition-colors hover:bg-chip hover:text-ink">
              {n.label}
            </Link>
          ))}
          {session?.user && (
            <Link href="/admin" className="ml-1 shrink-0 rounded bg-link px-2.5 py-1 font-medium text-white hover:bg-link-hover">
              관리
            </Link>
          )}
        </nav>
      </div>
    </header>
  );
}
