import Image from "next/image";
import type { Project } from "@/lib/projects";
import { tagColor } from "@/lib/colors";

// 아직 채우지 않은 "TODO_..." 주소는 링크를 숨깁니다.
function isUrl(value: string) {
  return value.startsWith("http://") || value.startsWith("https://");
}

const CATEGORY_LABEL: Record<Project["category"], string> = {
  course: "수업",
  team: "팀",
  personal: "개인",
  internal: "대내",
};

// 이력서의 프로젝트 한 줄 — 왼쪽은 기간·구분, 오른쪽은 내용
export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="grid gap-2 py-5 sm:grid-cols-[140px_1fr] sm:gap-6">
      <div className="flex flex-row items-center gap-2 text-sm text-mute sm:flex-col sm:items-start sm:gap-1.5">
        {project.period && <span className="font-mono text-xs tabular-nums">{project.period}</span>}
        <span className="rounded border border-link/30 bg-link/5 px-1.5 font-mono text-[11px] leading-5 text-link">
          {CATEGORY_LABEL[project.category]} 프로젝트
        </span>
      </div>

      <div className="flex min-w-0 flex-col gap-2.5">
        <h3 className="text-lg font-semibold text-ink">
          <span className="mr-1.5 font-mono text-link">▸</span>
          {project.title}
        </h3>
        <p className="text-[15px] leading-7 text-ink/85">{project.summary}</p>

        {project.highlights.length > 0 && (
          <ul className="flex list-['›_'] flex-col gap-1 pl-5 text-[15px] leading-7 text-ink/85 marker:font-mono marker:text-link">
            {project.highlights.map((h) => (
              <li key={h}>{h}</li>
            ))}
          </ul>
        )}

        {project.tech.length > 0 && (
          <div className="flex flex-wrap gap-1.5 pt-0.5">
            {project.tech.map((t) => (
              <span key={t} className={tagColor(0)}>
                {t}
              </span>
            ))}
          </div>
        )}

        {(isUrl(project.deployUrl) || isUrl(project.repoUrl) || project.links.length > 0) && (
          <div className="flex flex-wrap gap-x-4 gap-y-1 pt-1 font-mono text-[13px]">
            {isUrl(project.deployUrl) && (
              <a href={project.deployUrl} target="_blank" rel="noopener noreferrer" className="text-link hover:underline">
                ↗ 배포 사이트
              </a>
            )}
            {isUrl(project.repoUrl) && (
              <a href={project.repoUrl} target="_blank" rel="noopener noreferrer" className="text-link hover:underline">
                ↗ GitHub
              </a>
            )}
            {project.links.map((l) => (
              <a key={l.url} href={l.url} target="_blank" rel="noopener noreferrer" className="text-mute hover:text-link hover:underline">
                {l.label}
              </a>
            ))}
          </div>
        )}

        {/* 스크린샷은 노션 토글처럼 접어 둡니다 */}
        {project.image && (
          <details className="no-print group mt-1">
            <summary className="flex w-fit cursor-pointer list-none items-center gap-1 rounded px-1 py-0.5 text-sm text-mute hover:bg-chip [&::-webkit-details-marker]:hidden">
              <span className="inline-block transition-transform group-open:rotate-90">▸</span> 화면 보기
            </summary>
            <div className="mt-2 overflow-hidden rounded-md border border-hairline">
              <Image src={project.image} alt={`${project.title} 화면`} width={1280} height={720} className="h-auto w-full" />
            </div>
          </details>
        )}
      </div>
    </article>
  );
}
