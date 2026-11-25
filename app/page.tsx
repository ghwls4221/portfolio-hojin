import { ProjectCard } from "@/components/ProjectCard";
import { Timeline } from "@/components/Timeline";
import { getProfile } from "@/lib/profile";
import { getProjects, type ProjectCategory } from "@/lib/projects";
import { getActivities } from "@/lib/activities";
import { getStudyNotes } from "@/lib/study";
import Link from "next/link";
import { GRADIENT_TEXT, tagColor } from "@/lib/colors";

// 요청마다 DB에서 최신 목록을 읽도록 동적 렌더링으로 지정합니다.
// (빌드 시점에 DB에 접속하지 않으므로 Vercel 빌드도 안전합니다.)
export const dynamic = "force-dynamic";

const SECTIONS: { category: ProjectCategory; title: string }[] = [
  { category: "course", title: "수업 실습 프로젝트" },
  { category: "team", title: "팀 프로젝트" },
  { category: "personal", title: "개인 프로젝트" },
];

// Server Component — useEffect/fetch 없이 await로 DB를 바로 조회합니다.
export default async function Home() {
  // 프로필·프로젝트·활동 기록 모두 DB에서 읽습니다 — 관리자 페이지에서 고치면 바로 반영돼요.
  const [profile, projects, activities, notes] = await Promise.all([
    getProfile(),
    getProjects(),
    getActivities(),
    getStudyNotes({ limit: 3 }),
  ]);

  return (
    <main className="flex w-full flex-col">
      {/* 히어로 — 가운데 정렬, 큰 제목, 넓은 여백 */}
      <section className="relative overflow-hidden bg-card px-6 pb-20 pt-24 text-center sm:pt-28">
        {/* 히어로 뒤의 은은한 컬러 빛 (장식) */}
        <div aria-hidden className="pointer-events-none absolute inset-0">
          <div className="absolute -top-32 left-1/2 h-96 w-96 -translate-x-[110%] rounded-full bg-blue-400/25 blur-3xl dark:bg-blue-500/20" />
          <div className="absolute -top-24 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-violet-400/25 blur-3xl dark:bg-violet-500/20" />
          <div className="absolute -top-32 left-1/2 h-96 w-96 translate-x-[10%] rounded-full bg-pink-400/25 blur-3xl dark:bg-pink-500/20" />
        </div>
        <div className="relative mx-auto flex max-w-3xl flex-col items-center gap-5">
          <p className="text-base font-semibold text-violet-600 dark:text-violet-400">{profile.school}</p>
          <h1 className="text-balance text-5xl font-semibold leading-[1.08] tracking-tight text-ink sm:text-6xl">
            안녕하세요,
            <br />
            <span className={GRADIENT_TEXT}>{profile.name}</span>입니다.
          </h1>
          <p className="max-w-2xl text-balance text-lg leading-8 text-mute sm:text-xl">
            {profile.intro}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-7 gap-y-2 pt-1 text-lg">
            <a href="#projects" className="text-link hover:underline">
              프로젝트 보기 ›
            </a>
            {profile.githubUrl.startsWith("http") && (
              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-link hover:underline"
              >
                GitHub ›
              </a>
            )}
          </div>
          <ul className="flex flex-wrap justify-center gap-2 pt-6">
            {profile.skills.map((s, i) => (
              <li key={s} className={`rounded-full px-3.5 py-1.5 text-xs font-semibold ${tagColor(i)}`}>
                {s}
              </li>
            ))}
          </ul>
          {profile.email && (
            <p className="text-sm text-mute">
              연락처:{" "}
              <a href={`mailto:${profile.email}`} className="text-link hover:underline">
                {profile.email}
              </a>
            </p>
          )}
        </div>
      </section>

      {/* 자기소개 — 왼쪽은 소개 글, 오른쪽은 이번 학기에 한 것 */}
      <section id="about" className="scroll-mt-12 px-6 pt-20">
        <div className="mx-auto flex max-w-5xl flex-col gap-8">
          <h2 className={`text-center text-4xl font-semibold tracking-tight sm:text-5xl ${GRADIENT_TEXT}`}>
            About
          </h2>
          <div className="grid gap-6 rounded-[28px] bg-card p-8 shadow-[0_2px_24px_rgba(0,0,0,0.06)] sm:p-12 md:grid-cols-2 md:gap-12">
            <div className="flex min-w-0 flex-col gap-4">
              <h3 className="text-balance text-2xl font-semibold leading-snug tracking-tight text-ink sm:text-3xl">
                {profile.about.headline}
              </h3>
              {profile.about.paragraphs.map((p) => (
                <p key={p} className="text-base leading-7 text-mute">
                  {p}
                </p>
              ))}
              <div className="flex flex-wrap items-center gap-2 pt-2">
                <span className="text-xs font-semibold text-mute">관심 분야</span>
                {profile.about.interests.map((t, i) => (
                  <span key={t} className={`rounded-full px-3 py-1 text-xs font-semibold ${tagColor(i + 1)}`}>
                    {t}
                  </span>
                ))}
              </div>
            </div>
            <div className="flex min-w-0 flex-col gap-4">
              <p className="text-sm font-semibold text-violet-600 dark:text-violet-400">이번 학기에 한 것</p>
              <ul className="flex flex-col gap-4">
                {profile.about.thisSemester.map((item, i) => (
                  <li key={item.label} className="flex gap-3">
                    <span className={`mt-0.5 h-fit shrink-0 rounded-full px-2.5 py-0.5 text-xs font-semibold ${tagColor(i)}`}>
                      {item.label}
                    </span>
                    <p className="text-sm leading-6 text-ink/90">{item.text}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 프로젝트 — 연회색 바탕 위에 큰 둥근 카드 */}
      <section id="projects" className="scroll-mt-12 px-6 py-20">
        <div className="mx-auto flex max-w-5xl flex-col gap-20">
          {SECTIONS.map(({ category, title }) => {
            const items = projects.filter((p) => p.category === category);
            if (items.length === 0) return null;
            return (
              <div key={category} className="flex flex-col gap-8">
                <h2 className={`text-center text-4xl font-semibold tracking-tight sm:text-5xl ${GRADIENT_TEXT}`}>
                  {title}
                </h2>
                {items.map((p) => (
                  <ProjectCard key={p.id} project={p} />
                ))}
              </div>
            );
          })}
        </div>
      </section>

      {/* 최근 공부 기록 — 최신 3개만, 전체는 /study */}
      {notes.length > 0 && (
        <section id="study" className="scroll-mt-12 px-6 pb-20">
          <div className="mx-auto flex max-w-5xl flex-col gap-8">
            <h2 className={`text-center text-4xl font-semibold tracking-tight sm:text-5xl ${GRADIENT_TEXT}`}>
              공부 기록
            </h2>
            <div className="grid gap-4 md:grid-cols-3">
              {notes.map((n) => (
                <Link
                  key={n.id}
                  href={`/study/${n.id}`}
                  className="group flex flex-col gap-2 rounded-[24px] bg-card p-6 shadow-[0_2px_24px_rgba(0,0,0,0.06)] transition-transform hover:-translate-y-0.5"
                >
                  <div className="flex items-center gap-2 text-xs">
                    <span className="tabular-nums text-mute">{n.date}</span>
                    <span className="rounded-full bg-violet-100 px-2.5 py-0.5 font-semibold text-violet-700 dark:bg-violet-500/15 dark:text-violet-300">
                      {n.subject}
                    </span>
                  </div>
                  <p className="font-semibold leading-snug text-ink group-hover:text-link">{n.title}</p>
                  {n.summary && <p className="line-clamp-2 text-sm leading-6 text-mute">{n.summary}</p>}
                </Link>
              ))}
            </div>
            <Link href="/study" className="text-center text-lg text-link hover:underline">
              공부 기록 전체 보기 ›
            </Link>
          </div>
        </section>
      )}

      {/* 활동 기록 — 관리자 페이지에서 쌓아 가는 타임라인 */}
      {activities.length > 0 && (
        <section id="timeline" className="scroll-mt-12 px-6 pb-24">
          <div className="mx-auto flex max-w-3xl flex-col gap-8">
            <h2 className={`text-center text-4xl font-semibold tracking-tight sm:text-5xl ${GRADIENT_TEXT}`}>
              기록
            </h2>
            <Timeline activities={activities} />
          </div>
        </section>
      )}
    </main>
  );
}
