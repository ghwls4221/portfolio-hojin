import NextAuth from "next-auth";
import { authConfig } from "./auth.config";

// 요청이 페이지에 닿기 전에 먼저 실행됩니다. /admin 아래는 로그인 안 했으면 /login으로.
// Edge Runtime에서 돌기 때문에 bcrypt·mongoose가 없는 auth.config.ts만 씁니다.
const { auth } = NextAuth(authConfig);

export default auth;

export const config = {
  matcher: ["/admin/:path*"],
};
