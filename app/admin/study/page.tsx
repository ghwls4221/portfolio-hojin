import Link from "next/link";
import { getStudyNotes } from "@/lib/study";
import { deleteStudyAction } from "@/lib/admin-actions";
import { DeleteButton } from "@/components/admin/DeleteButton";

export default async function AdminStudyPage() {
  const notes = await getStudyNotes({ includePrivate: true });

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-3xl font-semibold tracking-tight text-ink">공부 기록</h1>
        <Link href="/admin/study/new" className="rounded-full bg-link px-4 py-2 text-sm font-medium text-white hover:bg-link-hover">
          + 새 기록
        </Link>
      </div>
      <ul className="flex flex-col overflow-hidden rounded-[24px] bg-card shadow-[0_2px_24px_rgba(0,0,0,0.06)]">
        {notes.length === 0 && <li className="px-6 py-8 text-center text-sm text-mute">아직 기록이 없어요.</li>}
        {notes.map((n) => (
          <li key={n.id} className="flex items-center gap-4 border-b border-hairline/50 px-6 py-4 last:border-b-0">
            <span className="w-24 shrink-0 text-xs tabular-nums text-mute">{n.date}</span>
            <div className="min-w-0 flex-1">
              <Link href={`/study/${n.id}`} className="block truncate font-medium text-ink hover:text-link">
                {n.title}
              </Link>
              <p className="text-xs text-mute">
                {n.subject}
                {!n.isPublic && " · 비공개"}
              </p>
            </div>
            <Link href={`/admin/study/${n.id}`} className="rounded-full px-3 py-1.5 text-xs font-medium text-link hover:bg-chip">
              수정
            </Link>
            <form action={deleteStudyAction}>
              <input type="hidden" name="id" value={n.id} />
              <DeleteButton />
            </form>
          </li>
        ))}
      </ul>
    </div>
  );
}
