import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";
import { connectDB } from "@/lib/mongodb";
import { Admin } from "@/models/Admin";
import { authConfig } from "./auth.config";

type AdminDocLike = { _id: unknown; name: string; email: string; passwordHash: string };

// 관리자 로그인 — admins 컬렉션의 이메일/비밀번호로만 로그인합니다.
// 세션은 AUTH_SECRET으로 서명한 JWT 쿠키로 유지됩니다.
export const { handlers, auth, signIn, signOut } = NextAuth({
  ...authConfig,
  providers: [
    Credentials({
      credentials: {
        email: { label: "이메일", type: "email" },
        password: { label: "비밀번호", type: "password" },
      },
      async authorize(credentials) {
        const email = typeof credentials?.email === "string" ? credentials.email : undefined;
        const password = typeof credentials?.password === "string" ? credentials.password : undefined;
        if (!email || !password) return null;

        await connectDB();
        const admin = await Admin.findOne({ email: email.toLowerCase() }).lean<AdminDocLike>();
        if (!admin) return null;

        // 해시를 풀지 않고, 입력값을 같은 방식으로 해싱해 비교만 합니다.
        const isValid = await bcrypt.compare(password, admin.passwordHash);
        if (!isValid) return null;

        // 이메일이 없을 때와 비밀번호가 틀렸을 때 모두 null — 계정 존재 여부를 알려주지 않습니다.
        return { id: String(admin._id), name: admin.name, email: admin.email };
      },
    }),
  ],
  session: { strategy: "jwt" },
  callbacks: {
    ...authConfig.callbacks,
    async jwt({ token, user }) {
      if (user) token.id = user.id;
      return token;
    },
    async session({ session, token }) {
      if (session.user) session.user.id = String(token.id);
      return session;
    },
  },
});
