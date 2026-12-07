import type { Project } from "@/lib/projects";
import { saveProjectAction } from "@/lib/admin-actions";
import { Field, TextArea, Select, Panel } from "@/components/admin/Form";
import { SubmitButton } from "@/components/SubmitButton";

const CATEGORY_OPTIONS = [
  { value: "course", label: "수업 실습 프로젝트" },
  { value: "team", label: "팀 프로젝트" },
  { value: "personal", label: "개인 프로젝트" },
  { value: "internal", label: "대내 프로젝트" },
];

// 새 프로젝트와 수정 화면이 같이 쓰는 폼입니다. project가 있으면 수정, 없으면 새로 만들기.
export function ProjectForm({ project }: { project?: Project }) {
  return (
    <form action={saveProjectAction} className="flex flex-col gap-6">
      {project && <input type="hidden" name="id" value={project.id} />}
      <Panel title="기본 정보">
        <Field name="title" label="프로젝트 이름" defaultValue={project?.title} required maxLength={100} />
        <TextArea name="summary" label="소개" defaultValue={project?.summary} rows={3} required maxLength={500} />
        <div className="grid gap-4 sm:grid-cols-3">
          <Select name="category" label="분류" options={CATEGORY_OPTIONS} defaultValue={project?.category ?? "personal"} />
          <Field name="period" label="기간" defaultValue={project?.period} placeholder="2026.09 ~ 2026.12" maxLength={40} />
          <Field name="order" label="순서" type="number" defaultValue={project?.order ?? 0} hint="작은 숫자가 먼저 보여요." />
        </div>
      </Panel>

      <Panel title="링크">
        <div className="grid gap-4 sm:grid-cols-2">
          <Field name="deployUrl" label="배포 사이트" defaultValue={project?.deployUrl} placeholder="https://..." />
          <Field name="repoUrl" label="GitHub 저장소" defaultValue={project?.repoUrl} placeholder="https://github.com/..." />
        </div>
        <Field
          name="image"
          label="스크린샷 이미지"
          defaultValue={project?.image}
          placeholder="/projects/이름.png 또는 https://..."
          hint="public/projects 폴더에 넣은 파일 경로나 https 이미지 주소"
        />
        <TextArea
          name="links"
          label="바로가기 버튼"
          defaultValue={project?.links.map((l) => `${l.label} | ${l.url}`).join("\n")}
          rows={3}
          hint="한 줄에 하나씩 '버튼 이름 | https://주소' 형식"
        />
      </Panel>

      <Panel title="상세">
        <TextArea name="tech" label="사용 기술" defaultValue={project?.tech.join("\n")} rows={4} hint="한 줄에 하나씩." />
        <TextArea
          name="highlights"
          label="주요 기능·내가 한 일"
          defaultValue={project?.highlights.join("\n")}
          rows={5}
          hint="한 줄에 하나씩. 이력서에 쓸 문장으로 적어 두면 좋아요."
        />
      </Panel>

      <div className="flex justify-end">
        <SubmitButton label={project ? "수정 저장" : "프로젝트 추가"} />
      </div>
    </form>
  );
}
