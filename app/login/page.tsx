import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { loginAction } from "@/lib/auth-actions";
import { SubmitButton } from "@/components/SubmitButton";

export const dynamic = "force-dynamic";

const fieldClass =
  "w-full rounded-md border border-hairline bg-card px-4 py-3 text-sm text-ink outline-none placeholder:text-mute focus:border-link focus:ring-2 focus:ring-link/20";

// 관리자 전용 로그인 화면입니다. 회원가입 링크는 일부러 없습니다.
export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const session = await auth();
  if (session?.user) {
    redirect("/admin");
  }
  const { error } = await searchParams;

  return (
    <main className="mx-auto flex w-full max-w-sm flex-1 flex-col justify-center gap-8 px-6 py-24">
      <div className="flex flex-col items-center gap-2 text-center">
        <p className="font-mono text-sm text-mute">
          <span className="text-link">$</span> sudo login
        </p>
        <h1 className="text-3xl font-bold tracking-tight text-ink">관리자 로그인</h1>
        <p className="text-sm text-mute">포트폴리오 내용을 관리하는 페이지예요.</p>
      </div>
      <form
        action={loginAction}
        className="flex flex-col gap-3 rounded-lg border border-hairline bg-card p-6"
      >
        {error && (
          <p className="rounded-md bg-red-50 px-4 py-3 text-sm text-red-600 dark:bg-red-500/10 dark:text-red-400">
            이메일 또는 비밀번호가 올바르지 않습니다.
          </p>
        )}
        <label htmlFor="email" className="sr-only">이메일</label>
        <input id="email" name="email" type="email" required autoComplete="username" placeholder="이메일" className={fieldClass} />
        <label htmlFor="password" className="sr-only">비밀번호</label>
        <input id="password" name="password" type="password" required autoComplete="current-password" placeholder="비밀번호" className={fieldClass} />
        <div className="pt-1">
          <SubmitButton label="로그인" />
        </div>
      </form>
    </main>
  );
}
