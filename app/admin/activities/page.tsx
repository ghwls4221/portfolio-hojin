import Link from "next/link";
import { getActivities } from "@/lib/activities";
import { deleteActivityAction } from "@/lib/admin-actions";
import { ActivityForm } from "@/components/admin/ActivityForm";
import { DeleteButton } from "@/components/admin/DeleteButton";

export default async function AdminActivitiesPage() {
  const activities = await getActivities();

  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-3xl font-semibold tracking-tight text-ink">활동 기록</h1>
      <ActivityForm />
      <ul className="flex flex-col overflow-hidden rounded-[24px] bg-card shadow-[0_2px_24px_rgba(0,0,0,0.06)]">
        {activities.length === 0 && <li className="px-6 py-8 text-center text-sm text-mute">아직 기록이 없어요.</li>}
        {activities.map((a) => (
          <li key={a.id} className="flex items-center gap-4 border-b border-hairline/50 px-6 py-4 last:border-b-0">
            <span className="w-16 shrink-0 text-xs tabular-nums text-mute">{a.date}</span>
            <div className="min-w-0 flex-1">
              <p className="truncate font-medium text-ink">{a.title}</p>
              <p className="text-xs text-mute">{a.category}</p>
            </div>
            <Link href={`/admin/activities/${a.id}`} className="rounded-full px-3 py-1.5 text-xs font-medium text-link hover:bg-chip">
              수정
            </Link>
            <form action={deleteActivityAction}>
              <input type="hidden" name="id" value={a.id} />
              <DeleteButton />
            </form>
          </li>
        ))}
      </ul>
    </div>
  );
}
