import { getGuestbookEntries } from "@/lib/guestbook";
import { deleteGuestbookAction } from "@/lib/admin-actions";
import { DeleteButton } from "@/components/admin/DeleteButton";

export default async function AdminGuestbookPage() {
  const entries = await getGuestbookEntries();

  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-3xl font-semibold tracking-tight text-ink">방명록 관리</h1>
      <ul className="flex flex-col overflow-hidden rounded-[24px] bg-card shadow-[0_2px_24px_rgba(0,0,0,0.06)]">
        {entries.length === 0 && <li className="px-6 py-8 text-center text-sm text-mute">아직 방명록이 없어요.</li>}
        {entries.map((e) => (
          <li key={e.id} className="flex items-start gap-4 border-b border-hairline/50 px-6 py-4 last:border-b-0">
            <div className="min-w-0 flex-1">
              <p className="text-sm font-semibold text-ink">
                {e.name} <span className="ml-1 text-xs font-normal text-mute">{e.createdAt}</span>
              </p>
              <p className="whitespace-pre-wrap text-sm text-ink/90">{e.message}</p>
            </div>
            <form action={deleteGuestbookAction}>
              <input type="hidden" name="id" value={e.id} />
              <DeleteButton />
            </form>
          </li>
        ))}
      </ul>
    </div>
  );
}
