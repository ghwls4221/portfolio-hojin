import { redirect } from "next/navigation";
import { auth } from "@/auth";

// 관리자 페이지와 관리자용 Server Action 맨 앞에서 부르는 확인 함수입니다.
// proxy.ts가 /admin 페이지 진입을 막아 주지만, Server Action은 어디서든 호출될 수
// 있으므로 액션 안에서도 반드시 다시 확인합니다(심층 방어).
export async function requireAdmin() {
  const session = await auth();
  if (!session?.user) {
    redirect("/login");
  }
  return session.user;
}
