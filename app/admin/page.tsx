import Link from "next/link";
import { getProjects } from "@/lib/projects";
import { getActivities } from "@/lib/activities";
import { getStudyNotes } from "@/lib/study";
import { getGuestbookEntries } from "@/lib/guestbook";
import { Panel } from "@/components/admin/Form";

export default async function AdminHome() {
  const [projects, activities, entries, notes] = await Promise.all([
    getProjects(),
    getActivities(),
    getGuestbookEntries(),
    getStudyNotes({ includePrivate: true }),
  ]);

  const cards = [
    { href: "/admin/profile", title: "프로필", desc: "자기소개, 기술, 연락처, 이번 학기에 한 것", count: null },
    { href: "/admin/projects", title: "프로젝트", desc: "프로젝트 추가·수정·삭제, 순서 정하기", count: projects.length },
    { href: "/admin/study", title: "공부 기록", desc: "배운 내용 정리, 과목별 분류, 공개·비공개 메모", count: notes.length },
    { href: "/admin/activities", title: "활동 기록", desc: "수업·프로젝트·자격증·수상·대외활동을 날짜별로", count: activities.length },
    { href: "/admin/guestbook", title: "방명록", desc: "스팸이나 부적절한 글 지우기", count: entries.length },
  ];

  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-3xl font-semibold tracking-tight text-ink">대시보드</h1>
      <div className="grid gap-4 sm:grid-cols-2">
        {cards.map((c) => (
          <Link key={c.href} href={c.href} className="group">
            <Panel>
              <div className="flex items-baseline justify-between gap-3">
                <p className="text-lg font-semibold text-ink group-hover:text-link">{c.title} ›</p>
                {c.count !== null && <p className="text-2xl font-semibold tabular-nums text-ink">{c.count}</p>}
              </div>
              <p className="text-sm text-mute">{c.desc}</p>
            </Panel>
          </Link>
        ))}
      </div>
      <p className="text-xs text-mute">
        여기서 바꾼 내용은 저장하는 즉시 공개 사이트에 반영돼요. 코드를 고치거나 다시 배포할 필요가 없어요.
      </p>
    </div>
  );
}
