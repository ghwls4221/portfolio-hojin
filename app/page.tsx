import Link from "next/link";
import { ProjectCard } from "@/components/ProjectCard";
import { Timeline } from "@/components/Timeline";
import { Section } from "@/components/Section";
import { PrintButton } from "@/components/PrintButton";
import { getProfile } from "@/lib/profile";
import { getProjects, type ProjectCategory } from "@/lib/projects";
import { getActivities } from "@/lib/activities";
import { getStudyNotes } from "@/lib/study";
import { tagColorFor } from "@/lib/colors";

// 요청마다 DB에서 최신 내용을 읽도록 동적 렌더링으로 지정합니다.
export const dynamic = "force-dynamic";

const PROJECT_ORDER: ProjectCategory[] = ["team", "internal", "personal", "course"];

// 터미널 출력처럼 "이름: 값" 한 줄
function Property({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="grid grid-cols-[88px_1fr] items-start gap-3 py-0.5 text-sm sm:grid-cols-[110px_1fr]">
      <span className="text-mute">{label}:</span>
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
      {/* 머리말 — 터미널 창 안에 이름과 연락처 */}
      <header className="term overflow-hidden">
        <div className="flex items-center justify-between gap-3 border-b border-hairline px-4 py-2.5">
          <div className="flex items-center gap-1.5" aria-hidden>
            <span className="size-2.5 rounded-full bg-[#ff5f57]/80" />
            <span className="size-2.5 rounded-full bg-[#febc2e]/80" />
            <span className="size-2.5 rounded-full bg-[#28c840]/80" />
          </div>
          <p className="truncate font-mono text-xs text-mute">guest@portfolio: ~</p>
          <PrintButton />
        </div>

        <div className="flex flex-col gap-5 px-5 py-7 font-mono sm:px-8 sm:py-9">
          <div className="flex flex-col gap-2">
            <p className="text-sm text-mute">
              <span className="text-link">$</span> whoami
            </p>
            <h1 className="font-sans text-4xl font-bold tracking-tight text-ink sm:text-5xl">
              {profile.name}
              <span className="cursor" aria-hidden />
            </h1>
            <p className="font-sans text-sm text-mute">{profile.school}</p>
            {profile.about.headline && <p className="font-sans text-lg text-ink/80">{profile.about.headline}</p>}
          </div>

          <div className="flex flex-col gap-1.5">
            <p className="text-sm text-mute">
              <span className="text-link">$</span> cat contact.txt
            </p>
            <div>
              {profile.email && (
                <Property label="email">
                  <a href={`mailto:${profile.email}`} className="text-cyan hover:underline">
                    {profile.email}
                  </a>
                </Property>
              )}
              {profile.githubUrl.startsWith("http") && (
                <Property label="github">
                  <a href={profile.githubUrl} target="_blank" rel="noopener noreferrer" className="break-all text-cyan hover:underline">
                    {profile.githubUrl.replace(/^https?:\/\//, "")}
                  </a>
                </Property>
              )}
              {profile.about.interests.length > 0 && (
                <Property label="interests">{profile.about.interests.join(", ")}</Property>
              )}
            </div>
          </div>
        </div>
      </header>

      <Section id="about" title="소개" cmd="cat about.md">
        <div className="flex flex-col gap-3 text-[15px] leading-8 text-ink/90">
          {/* 소개 문단이 없으면 한 줄 소개(intro)를 대신 보여줍니다 */}
          {profile.about.paragraphs.length === 0 && profile.intro && <p>{profile.intro}</p>}
          {profile.about.paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      </Section>

      {profile.skills.length > 0 && (
        <Section title="기술 스택" cmd="ls ./skills">
          <div className="flex flex-wrap gap-2">
            {profile.skills.map((s) => (
              <span key={s} className="rounded-md border border-hairline bg-card px-2.5 py-1 font-mono text-[13px] text-ink transition-colors hover:border-link/50 hover:text-link">
                {s}
              </span>
            ))}
          </div>
        </Section>
      )}

      <Section id="projects" title="프로젝트" cmd="ls -l ./projects">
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
          cmd="tail -n 5 study.log"
          action={
            <Link href="/study" className="no-print font-mono text-xs text-mute hover:text-link">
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
                    <span className="font-mono text-xs tabular-nums">{n.date.replaceAll("-", ".")}</span>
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
        <Section id="timeline" title="활동" cmd="cat history.log">
          <Timeline activities={activities} />
        </Section>
      )}
    </main>
  );
}
