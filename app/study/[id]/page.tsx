import Link from "next/link";
import { notFound } from "next/navigation";
import { auth } from "@/auth";
import { getStudyNote } from "@/lib/study";
import { tagColor } from "@/lib/colors";

export const dynamic = "force-dynamic";

// 공부 기록 상세. 본문은 React가 글자로만 출력하므로(HTML로 해석하지 않음) XSS 걱정이 없습니다.
// 비공개 글은 관리자가 아니면 "없는 글"(404)로 보여서 존재 여부도 알 수 없게 합니다.
export default async function StudyNotePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const [note, session] = await Promise.all([getStudyNote(id), auth()]);
  const isAdmin = Boolean(session?.user);
  if (!note || (!note.isPublic && !isAdmin)) notFound();

  return (
    <main className="mx-auto flex w-full max-w-3xl flex-col gap-6 px-6 py-16">
      <div className="flex items-center justify-between">
        <Link href="/study" className="text-sm text-link hover:underline">
          ‹ 공부 기록
        </Link>
        {isAdmin && (
          <Link href={`/admin/study/${note.id}`} className="text-sm text-link hover:underline">
            수정하기
          </Link>
        )}
      </div>

      <article className="flex flex-col gap-6 rounded-[28px] bg-card p-8 shadow-[0_2px_24px_rgba(0,0,0,0.06)] sm:p-12">
        <header className="flex flex-col gap-3">
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="tabular-nums text-mute">{note.date}</span>
            <Link
              href={`/study?subject=${encodeURIComponent(note.subject)}`}
              className="rounded-full bg-violet-100 px-2.5 py-0.5 font-semibold text-violet-700 dark:bg-violet-500/15 dark:text-violet-300"
            >
              {note.subject}
            </Link>
            {!note.isPublic && <span className="rounded-full bg-chip px-2.5 py-0.5 font-semibold text-mute">비공개</span>}
          </div>
          <h1 className="text-balance text-3xl font-semibold leading-tight tracking-tight text-ink sm:text-4xl">
            {note.title}
          </h1>
          {note.summary && <p className="text-lg leading-7 text-mute">{note.summary}</p>}
        </header>

        {note.content && (
          <div className="whitespace-pre-wrap break-words border-t border-hairline/60 pt-6 text-base leading-8 text-ink/90">
            {note.content}
          </div>
        )}

        {(note.tags.length > 0 || note.link) && (
          <footer className="flex flex-wrap items-center gap-2 border-t border-hairline/60 pt-5">
            {note.tags.map((t, i) => (
              <span key={t} className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${tagColor(i)}`}>
                #{t}
              </span>
            ))}
            {note.link && (
              <a href={note.link} target="_blank" rel="noopener noreferrer" className="ml-auto text-sm text-link hover:underline">
                관련 링크 ›
              </a>
            )}
          </footer>
        )}
      </article>
    </main>
  );
}
