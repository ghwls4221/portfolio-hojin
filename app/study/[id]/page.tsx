import Link from "next/link";
import { notFound } from "next/navigation";
import { auth } from "@/auth";
import { getStudyNote } from "@/lib/study";
import { tagColor, tagColorFor } from "@/lib/colors";

export const dynamic = "force-dynamic";

// 공부 기록 상세. 본문은 React가 글자로만 출력하므로(HTML로 해석하지 않음) XSS 걱정이 없습니다.
// 비공개 글은 관리자가 아니면 "없는 글"(404)로 보여서 존재 여부도 알 수 없게 합니다.
export default async function StudyNotePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const [note, session] = await Promise.all([getStudyNote(id), auth()]);
  const isAdmin = Boolean(session?.user);
  if (!note || (!note.isPublic && !isAdmin)) notFound();

  return (
    <main className="mx-auto flex w-full max-w-3xl flex-col gap-8 px-4 pb-24 pt-10 sm:px-6">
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

      <article className="flex flex-col gap-6">
        <header className="flex flex-col gap-3">
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="tabular-nums text-mute">{note.date}</span>
            <Link
              href={`/study?subject=${encodeURIComponent(note.subject)}`}
              className={tagColorFor(note.subject)}
            >
              {note.subject}
            </Link>
            {!note.isPublic && <span className="tag tag-0">비공개</span>}
          </div>
          <h1 className="text-balance text-3xl font-bold leading-tight tracking-tight text-ink sm:text-4xl">
            {note.title}
          </h1>
          {note.summary && <p className="text-lg leading-7 text-mute">{note.summary}</p>}
        </header>

        {note.content && (
          <div className="whitespace-pre-wrap break-words border-t border-hairline pt-6 text-base leading-8 text-ink/90">
            {note.content}
          </div>
        )}

        {(note.tags.length > 0 || note.link) && (
          <footer className="flex flex-wrap items-center gap-2 border-t border-hairline pt-5">
            {note.tags.map((t, i) => (
              <span key={t} className={`${tagColor(i)}`}>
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
