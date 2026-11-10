"use client";
// 삭제 전에 한 번 더 물어보는 버튼입니다. 브라우저의 확인창(confirm)을 쓰기 때문에 Client Component예요.
// 실제 삭제와 권한 확인은 서버의 Server Action이 합니다.
import { useFormStatus } from "react-dom";

export function DeleteButton({ label = "삭제" }: { label?: string }) {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      onClick={(e) => {
        if (!window.confirm("정말 삭제할까요? 되돌릴 수 없어요.")) e.preventDefault();
      }}
      className="rounded-full px-3 py-1.5 text-xs font-medium text-red-600 transition-colors hover:bg-red-50 disabled:opacity-50 dark:text-red-400 dark:hover:bg-red-500/10"
    >
      {pending ? "삭제 중..." : label}
    </button>
  );
}
