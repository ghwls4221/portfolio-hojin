import type { NextAuthConfig } from "next-auth";

// proxy.ts(Edge Runtime)에서도 쓸 수 있는 가벼운 설정입니다.
// bcrypt·mongoose를 쓰는 실제 로그인 로직은 auth.ts에만 둡니다.
export const authConfig = {
  pages: {
    signIn: "/login",
  },
  callbacks: {
    // /admin 아래 페이지는 로그인해야만 들어갈 수 있습니다.
    // false를 반환하면 자동으로 /login으로 보냅니다.
    authorized({ auth, request: { nextUrl } }) {
      if (nextUrl.pathname.startsWith("/admin")) return !!auth?.user;
      return true;
    },
  },
  providers: [],
} satisfies NextAuthConfig;
