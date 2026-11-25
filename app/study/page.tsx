import Link from "next/link";
import { auth } from "@/auth";
import { getStudyNotes, getStudySubjects } from "@/lib/study";
import { GRADIENT_TEXT, tagColor } from "@/lib/colors";

export const dynamic = "force-dynamic";

// 공부 기록 목록 — ?subject=웹서버보안 처럼 과목별로 걸러 볼 수 있습니다.
export default async function StudyPage({
  searchParams,
}: {
  searchParams: Promise<{ subject?: string | string[] }>;
}) {
  const session = await auth();
  const isAdmin = Boolean(session?.user);
  const subjects = await getStudySubjects(isAdmin);

  // 쿼리 값은 문자열 하나만, 그리고 실제로 있는 과목일 때만 필터로 씁니다.
  const raw = (await searchParams).subject;
  const subject = typeof raw === "string" && subjects.includes(raw) ? raw : undefined;
  const notes = await getStudyNotes({ includePrivate: isAdmin, subject });

  const chip = (active: boolean) =>
    `rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
      active ? "bg-link text-white" : "bg-card text-ink hover:text-link"
    }`;

  return (
    <main className="mx-auto flex w-full max-w-3xl flex-col gap-10 px-6 py-20">
      <div className="flex flex-col items-center gap-3 text-center">
        <h1 className={`text-5xl font-semibold tracking-tight ${GRADIENT_TEXT}`}>공부 기록</h1>
        <p className="text-lg text-mute">수업과 혼자 공부한 내용을 정리해 두는 곳이에요.</p>
      </div>

      {subjects.length > 1 && (
        <nav className="flex flex-wrap justify-center gap-2">
          <Link href="/study" className={chip(!subject)}>
            전체
          </Link>
          {subjects.map((s) => (
            <Link key={s} href={`/study?subject=${encodeURIComponent(s)}`} className={chip(s === subject)}>
              {s}
            </Link>
          ))}
        </nav>
      )}

      <ul className="flex flex-col gap-4">
        {notes.length === 0 && (
          <li className="rounded-[24px] bg-card px-6 py-10 text-center text-sm text-mute">아직 정리한 글이 없어요.</li>
        )}
        {notes.map((n) => (
          <li key={n.id}>
            <Link
              href={`/study/${n.id}`}
              className="group flex flex-col gap-2 rounded-[24px] bg-card p-6 shadow-[0_2px_24px_rgba(0,0,0,0.06)] transition-transform hover:-translate-y-0.5 sm:p-7"
            >
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <span className="tabular-nums text-mute">{n.date}</span>
                <span className="rounded-full bg-violet-100 px-2.5 py-0.5 font-semibold text-violet-700 dark:bg-violet-500/15 dark:text-violet-300">
                  {n.subject}
                </span>
                {!n.isPublic && (
                  <span className="rounded-full bg-chip px-2.5 py-0.5 font-semibold text-mute">비공개</span>
                )}
              </div>
              <p className="text-lg font-semibold text-ink group-hover:text-link">{n.title}</p>
              {n.summary && <p className="text-sm leading-6 text-mute">{n.summary}</p>}
              {n.tags.length > 0 && (
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {n.tags.map((t, i) => (
                    <span key={t} className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${tagColor(i)}`}>
                      #{t}
                    </span>
                  ))}
                </div>
              )}
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
