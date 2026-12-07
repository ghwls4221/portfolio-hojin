import { createGuestbookAction } from "@/lib/actions";
import { getGuestbookEntries } from "@/lib/guestbook";
import { SubmitButton } from "@/components/SubmitButton";

export const dynamic = "force-dynamic";

const fieldClass =
  "w-full rounded-md border border-hairline bg-card px-4 py-3 text-sm text-ink outline-none transition-shadow placeholder:text-mute focus:border-link focus:ring-2 focus:ring-link/20";

// 방명록: 읽기(Server Component에서 DB 조회) + 쓰기(<form action> + Server Action)
// React는 {entry.message}를 자동으로 이스케이프하므로, 누가 <script>를 써도 실행되지 않습니다(XSS 방지).
export default async function GuestbookPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const { error } = await searchParams;
  const entries = await getGuestbookEntries();

  return (
    <main className="mx-auto flex w-full max-w-3xl flex-col gap-8 px-4 pb-24 pt-14 sm:px-6 sm:pt-20">
      <div className="flex flex-col gap-2 border-b border-hairline pb-6">
        <p className="font-mono text-sm text-mute">
          <span className="text-link">$</span> echo &quot;hello&quot; &gt;&gt; guestbook.txt
        </p>
        <h1 className="text-4xl font-bold tracking-tight text-ink">방명록</h1>
        <p className="text-lg text-mute">다녀가셨다면 한마디 남겨 주세요.</p>
      </div>

      <form
        action={createGuestbookAction}
        className="flex flex-col gap-3 rounded-lg border border-hairline bg-card p-6 sm:p-8"
      >
        <input name="name" placeholder="이름 (20자 이내)" required maxLength={20} className={fieldClass} />
        <textarea
          name="message"
          placeholder="메시지 (200자 이내)"
          required
          maxLength={200}
          rows={3}
          className={`${fieldClass} resize-none`}
        />
        {error && (
          <p className="text-sm text-red-600">이름과 메시지를 길이 제한에 맞게 입력해주세요.</p>
        )}
        <div className="flex justify-end pt-1">
          <SubmitButton label="남기기" />
        </div>
      </form>

      <ul className="flex flex-col overflow-hidden rounded-lg border border-hairline bg-card">
        {entries.length === 0 && (
          <li className="px-6 py-8 text-center text-sm text-mute">
            아직 방명록이 없습니다. 첫 글을 남겨주세요!
          </li>
        )}
        {entries.map((entry) => (
          <li key={entry.id} className="flex flex-col gap-1 border-b border-hairline/50 px-6 py-5 last:border-b-0">
            <div className="flex items-baseline gap-2">
              <span className="text-sm font-semibold text-ink">{entry.name}</span>
              <span className="text-xs text-mute">{entry.createdAt}</span>
            </div>
            <p className="whitespace-pre-wrap text-sm leading-6 text-ink/90">{entry.message}</p>
          </li>
        ))}
      </ul>
    </main>
  );
}
