import Link from "next/link";
import { auth } from "@/auth";
import { getStudyNotes, getStudySubjects } from "@/lib/study";
import { tagColorFor } from "@/lib/colors";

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
    `rounded-md px-2.5 py-1 text-sm transition-colors ${
      active ? "bg-ink text-canvas" : "text-mute hover:bg-chip hover:text-ink"
    }`;

  return (
    <main className="mx-auto flex w-full max-w-4xl flex-col gap-8 px-4 pb-24 pt-14 sm:px-6 sm:pt-20">
      <div className="flex flex-col gap-2">
        <p className="font-mono text-sm text-mute">
          <span className="text-link">$</span> cat study.log
        </p>
        <h1 className="text-4xl font-bold tracking-tight text-ink">공부 기록</h1>
        <p className="text-lg text-mute">수업과 자격증 공부, CTF를 하면서 정리한 노트예요.</p>
      </div>

      {subjects.length > 1 && (
        <nav className="-mt-2 flex flex-wrap gap-1">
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

      <ul className="flex flex-col divide-y divide-hairline border-y border-hairline">
        {notes.length === 0 && (
          <li className="py-10 text-center text-sm text-mute">아직 정리한 글이 없어요.</li>
        )}
        {notes.map((n) => (
          <li key={n.id}>
            <Link
              href={`/study/${n.id}`}
              className="group -mx-2 flex flex-col gap-1.5 rounded px-2 py-4 transition-colors hover:bg-soft"
            >
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <span className="tabular-nums text-mute">{n.date}</span>
                <span className={tagColorFor(n.subject)}>
                  {n.subject}
                </span>
                {!n.isPublic && (
                  <span className="tag tag-0">비공개</span>
                )}
              </div>
              <p className="text-lg font-semibold text-ink">{n.title}</p>
              {n.summary && <p className="text-sm leading-6 text-mute">{n.summary}</p>}
              {n.tags.length > 0 && (
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {n.tags.map((t) => (
                    <span key={t} className="text-xs text-mute">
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
