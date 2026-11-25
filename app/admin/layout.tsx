import Link from "next/link";
import type { ReactNode } from "react";
import { requireAdmin } from "@/lib/admin";
import { logoutAction } from "@/lib/auth-actions";

export const dynamic = "force-dynamic";

const MENU = [
  { href: "/admin", label: "대시보드" },
  { href: "/admin/profile", label: "프로필" },
  { href: "/admin/projects", label: "프로젝트" },
  { href: "/admin/study", label: "공부 기록" },
  { href: "/admin/activities", label: "활동 기록" },
  { href: "/admin/guestbook", label: "방명록" },
];

// /admin 아래 모든 페이지의 공통 틀 — 여기서도 로그인을 한 번 더 확인합니다.
export default async function AdminLayout({ children }: { children: ReactNode }) {
  const user = await requireAdmin();

  return (
    <div className="mx-auto flex w-full max-w-4xl flex-1 flex-col gap-8 px-6 py-12">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs font-semibold text-violet-600 dark:text-violet-400">관리자</p>
          <p className="text-sm text-mute">{user.name}님으로 로그인함</p>
        </div>
        <div className="flex items-center gap-3 text-sm">
          <Link href="/" className="text-link hover:underline">
            사이트 보기 ›
          </Link>
          <form action={logoutAction}>
            <button type="submit" className="rounded-full border border-hairline px-3.5 py-1.5 text-xs text-ink hover:border-link hover:text-link">
              로그아웃
            </button>
          </form>
        </div>
      </div>
      <nav className="flex flex-wrap gap-2">
        {MENU.map((m) => (
          <Link
            key={m.href}
            href={m.href}
            className="rounded-full bg-chip px-4 py-2 text-sm font-medium text-ink transition-colors hover:bg-link hover:text-white"
          >
            {m.label}
          </Link>
        ))}
      </nav>
      {children}
    </div>
  );
}
