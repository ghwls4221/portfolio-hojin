"use server";

import { redirect } from "next/navigation";
import { AuthError } from "next-auth";
import { signIn, signOut } from "@/auth";

// 로그인 실패(AuthError)만 잡아서 /login?error=1로 보냅니다.
// 로그인 성공 시의 redirect도 내부적으로는 에러를 던지는 방식이라, 다른 에러는 다시 던져야 합니다.
export async function loginAction(formData: FormData) {
  try {
    await signIn("credentials", {
      email: formData.get("email"),
      password: formData.get("password"),
      redirectTo: "/admin",
    });
  } catch (error) {
    if (error instanceof AuthError) {
      redirect("/login?error=1");
    }
    throw error;
  }
}

export async function logoutAction() {
  await signOut({ redirectTo: "/" });
}
