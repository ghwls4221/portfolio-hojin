import Link from "next/link";
import { ProjectCard } from "@/components/ProjectCard";
import { Timeline } from "@/components/Timeline";
import { Section } from "@/components/Section";
import { PrintButton } from "@/components/PrintButton";
import { getProfile } from "@/lib/profile";
import { getProjects, type ProjectCategory } from "@/lib/projects";
import { getActivities } from "@/lib/activities";
import { getStudyNotes } from "@/lib/study";
import { tagColor, tagColorFor } from "@/lib/colors";

// 요청마다 DB에서 최신 내용을 읽도록 동적 렌더링으로 지정합니다.
export const dynamic = "force-dynamic";

const PROJECT_ORDER: ProjectCategory[] = ["team", "personal", "course"];

// 노션 페이지 속성처럼 "이름 | 값" 한 줄
function Property({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="grid grid-cols-[88px_1fr] items-start gap-3 py-1 text-sm sm:grid-cols-[120px_1fr]">
      <span className="text-mute">{label}</span>
      <div className="min-w-0 text-ink">{children}</div>
    </div>
  );
}

// 홈 = 한 장짜리 이력서. 모든 내용은 DB에서 읽고, 관리자 페이지에서 고치면 바로 반영됩니다.
export default async function Home() {
  const [profile, projects, activities, notes] = await Promise.all([
    getProfile(),
    getProjects(),
    getActivities(),
    getStudyNotes({ limit: 5 }),
  ]);

  const sortedProjects = [...projects].sort(
    (a, b) => PROJECT_ORDER.indexOf(a.category) - PROJECT_ORDER.indexOf(b.category) || a.order - b.order
  );

  return (
    <main className="mx-auto flex w-full max-w-4xl flex-col gap-14 px-4 pb-24 pt-14 sm:px-6 sm:pt-20">
      {/* 머리말 — 이름, 한 줄 소개, 기본 정보 */}
      <header className="flex flex-col gap-6">
        <div className="flex items-start justify-between gap-4">
          <div className="flex flex-col gap-2">
            <p className="text-sm text-mute">{profile.school}</p>
            <h1 className="text-4xl font-bold tracking-tight text-ink sm:text-5xl">{profile.name}</h1>
            {profile.about.headline && <p className="text-lg text-ink/80">{profile.about.headline}</p>}
          </div>
          <PrintButton />
        </div>

        <div className="border-y border-hairline py-2">
          {profile.email && (
            <Property label="이메일">
              <a href={`mailto:${profile.email}`} className="text-link hover:underline">
                {profile.email}
              </a>
            </Property>
          )}
          {profile.githubUrl.startsWith("http") && (
            <Property label="GitHub">
              <a href={profile.githubUrl} target="_blank" rel="noopener noreferrer" className="break-all text-link hover:underline">
                {profile.githubUrl.replace(/^https?:\/\//, "")}
              </a>
            </Property>
          )}
          {profile.about.interests.length > 0 && (
            <Property label="관심 분야">
              <div className="flex flex-wrap gap-1.5">
                {profile.about.interests.map((t, i) => (
                  <span key={t} className={tagColor(i + 1)}>
                    {t}
                  </span>
                ))}
              </div>
            </Property>
          )}
          <Property label="포트폴리오">
            <span className="text-ink/80">
              프로젝트 {projects.length}개 ·{" "}
              <Link href="/study" className="text-link hover:underline">
                공부 기록
              </Link>{" "}
              · 활동 {activities.length}건
            </span>
          </Property>
        </div>
      </header>

      <Section id="about" title="소개">
        <div className="flex flex-col gap-3 text-[15px] leading-8 text-ink/90">
          {/* 소개 문단이 없으면 한 줄 소개(intro)를 대신 보여줍니다 */}
          {profile.about.paragraphs.length === 0 && profile.intro && <p>{profile.intro}</p>}
          {profile.about.paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
        {profile.about.thisSemester.length > 0 && (
          <div className="mt-5 rounded-md bg-soft px-4 py-3">
            <p className="mb-2 text-sm font-semibold text-ink">💡 이번 학기에 한 것</p>
            <ul className="flex flex-col gap-1.5 text-sm leading-6">
              {profile.about.thisSemester.map((item) => (
                <li key={item.label} className="grid gap-1 sm:grid-cols-[110px_1fr] sm:gap-3">
                  <span className="font-medium text-ink">{item.label}</span>
                  <span className="text-ink/80">{item.text}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </Section>

      {profile.skills.length > 0 && (
        <Section title="기술 스택">
          <div className="flex flex-wrap gap-2">
            {profile.skills.map((s) => (
              <span key={s} className="rounded-md border border-hairline px-2.5 py-1 text-sm text-ink">
                {s}
              </span>
            ))}
          </div>
        </Section>
      )}

      <Section id="projects" title="프로젝트">
        <div className="flex flex-col divide-y divide-hairline">
          {sortedProjects.map((p) => (
            <ProjectCard key={p.id} project={p} />
          ))}
        </div>
      </Section>

      {notes.length > 0 && (
        <Section
          id="study"
          title="최근 공부 기록"
          action={
            <Link href="/study" className="no-print text-sm text-mute hover:text-link">
              전체 보기 →
            </Link>
          }
        >
          <ul className="flex flex-col">
            {notes.map((n) => (
              <li key={n.id}>
                <Link
                  href={`/study/${n.id}`}
                  className="-mx-2 grid gap-1 rounded px-2 py-2.5 transition-colors hover:bg-soft sm:grid-cols-[140px_1fr] sm:gap-6"
                >
                  <span className="flex items-center gap-2 text-sm text-mute">
                    <span className="tabular-nums">{n.date.replaceAll("-", ".")}</span>
                  </span>
                  <span className="flex min-w-0 flex-wrap items-center gap-2">
                    <span className={tagColorFor(n.subject)}>{n.subject}</span>
                    <span className="font-medium text-ink">{n.title}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </Section>
      )}

      {activities.length > 0 && (
        <Section id="timeline" title="활동">
          <Timeline activities={activities} />
        </Section>
      )}
    </main>
  );
}
