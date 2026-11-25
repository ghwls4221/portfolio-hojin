import Link from "next/link";
import { auth } from "@/auth";
import { getProfile } from "@/lib/profile";

// 모든 페이지 상단에 붙는 공통 내비게이션 (app/layout.tsx에서 렌더)
// 반투명 배경 + 블러로 스크롤해도 위에 떠 있는 얇은 바
// 관리자로 로그인했을 때만 "관리" 메뉴가 보입니다 (진짜 보호는 proxy.ts와 requireAdmin이 합니다).
export async function SiteHeader() {
  const [profile, session] = await Promise.all([getProfile(), auth()]);

  return (
    <header className="sticky top-0 z-50 border-b border-hairline/50 bg-canvas/80 backdrop-blur-xl">
      <div className="mx-auto flex h-12 max-w-5xl items-center justify-between gap-4 px-6">
        <Link href="/" className="shrink-0 text-sm font-semibold tracking-tight text-ink">
          {profile.name}
        </Link>
        <nav className="flex items-center gap-4 overflow-x-auto text-xs text-ink/80 sm:gap-6">
          <Link href="/#about" className="shrink-0 transition-colors hover:text-ink">
            소개
          </Link>
          <Link href="/#projects" className="shrink-0 transition-colors hover:text-ink">
            프로젝트
          </Link>
          <Link href="/study" className="shrink-0 transition-colors hover:text-ink">
            공부
          </Link>
          <Link href="/#timeline" className="shrink-0 transition-colors hover:text-ink">
            기록
          </Link>
          <Link href="/guestbook" className="shrink-0 transition-colors hover:text-ink">
            방명록
          </Link>
          {profile.githubUrl.startsWith("http") && (
            <a
              href={profile.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="shrink-0 transition-colors hover:text-ink"
            >
              GitHub
            </a>
          )}
          {session?.user && (
            <Link href="/admin" className="shrink-0 rounded-full bg-link px-3 py-1 font-medium text-white hover:bg-link-hover">
              관리
            </Link>
          )}
        </nav>
      </div>
    </header>
  );
}
