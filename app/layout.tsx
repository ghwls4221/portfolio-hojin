import type { Metadata } from "next";
import type { ReactNode } from "react";
import { SiteHeader } from "@/components/SiteHeader";
import { getProfile } from "@/lib/profile";
import "./globals.css";

// 브라우저 탭 제목도 관리자 페이지에서 바꾼 이름을 따라갑니다.
export async function generateMetadata(): Promise<Metadata> {
  const profile = await getProfile();
  return {
    title: `${profile.name} — 포트폴리오`,
    description: profile.intro || "Next.js + MongoDB로 만든 개인 포트폴리오",
  };
}

// 서체: Pretendard (한글이 깔끔하게 보이는 무료 서체). 불러오지 못하면 시스템 서체로 대체됩니다.
export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ko" className="h-full">
      <head>
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css"
        />
      </head>
      <body className="flex min-h-full flex-col font-sans">
        <SiteHeader />
        {children}
        <footer className="no-print mt-auto border-t border-hairline py-8 text-center text-xs text-mute">
          Next.js 16 · MongoDB Atlas · Vercel
        </footer>
      </body>
    </html>
  );
}
