import Link from "next/link";
import { getProjects } from "@/lib/projects";
import { deleteProjectAction } from "@/lib/admin-actions";
import { DeleteButton } from "@/components/admin/DeleteButton";

const CATEGORY_LABEL: Record<string, string> = { course: "수업 실습", team: "팀", personal: "개인" };

export default async function AdminProjectsPage() {
  const projects = await getProjects();

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between gap-4">
        <h1 className="text-3xl font-semibold tracking-tight text-ink">프로젝트</h1>
        <Link href="/admin/projects/new" className="rounded-full bg-link px-4 py-2 text-sm font-medium text-white hover:bg-link-hover">
          + 새 프로젝트
        </Link>
      </div>
      <ul className="flex flex-col overflow-hidden rounded-[24px] bg-card shadow-[0_2px_24px_rgba(0,0,0,0.06)]">
        {projects.length === 0 && <li className="px-6 py-8 text-center text-sm text-mute">아직 프로젝트가 없어요.</li>}
        {projects.map((p) => (
          <li key={p.id} className="flex items-center gap-4 border-b border-hairline/50 px-6 py-4 last:border-b-0">
            <span className="w-8 shrink-0 text-center text-xs tabular-nums text-mute">{p.order}</span>
            <div className="min-w-0 flex-1">
              <p className="truncate font-medium text-ink">{p.title}</p>
              <p className="text-xs text-mute">
                {CATEGORY_LABEL[p.category]} · {p.period || "기간 없음"}
              </p>
            </div>
            <Link href={`/admin/projects/${p.id}`} className="rounded-full px-3 py-1.5 text-xs font-medium text-link hover:bg-chip">
              수정
            </Link>
            <form action={deleteProjectAction}>
              <input type="hidden" name="id" value={p.id} />
              <DeleteButton />
            </form>
          </li>
        ))}
      </ul>
    </div>
  );
}
