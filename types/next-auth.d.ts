import type { DefaultSession } from "next-auth";

// session.user.id를 타입 에러 없이 쓰기 위한 타입 확장입니다.
declare module "next-auth" {
  interface Session {
    user: { id: string } & DefaultSession["user"];
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    id?: string;
  }
}
