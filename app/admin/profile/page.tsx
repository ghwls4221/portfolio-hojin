import { getProfile } from "@/lib/profile";
import { updateProfileAction } from "@/lib/admin-actions";
import { Field, TextArea, Panel } from "@/components/admin/Form";
import { SubmitButton } from "@/components/SubmitButton";

export default async function AdminProfilePage({
  searchParams,
}: {
  searchParams: Promise<{ saved?: string }>;
}) {
  const { saved } = await searchParams;
  const p = await getProfile();

  return (
    <form action={updateProfileAction} className="flex flex-col gap-6">
      <div className="flex items-center justify-between gap-4">
        <h1 className="text-3xl font-semibold tracking-tight text-ink">프로필</h1>
        {saved && <p className="text-sm font-medium text-emerald-600 dark:text-emerald-400">저장했어요 ✓</p>}
      </div>

      <Panel title="첫 화면">
        <div className="grid gap-4 sm:grid-cols-2">
          <Field name="name" label="이름" defaultValue={p.name} required maxLength={30} />
          <Field name="school" label="소속" defaultValue={p.school} maxLength={60} placeholder="중부대학교 정보보호학과" />
        </div>
        <TextArea name="intro" label="한 줄 소개" defaultValue={p.intro} rows={2} maxLength={300} />
        <div className="grid gap-4 sm:grid-cols-2">
          <Field name="githubUrl" label="GitHub 주소" defaultValue={p.githubUrl} placeholder="https://github.com/..." hint="https://로 시작해야 해요." />
          <Field name="email" label="연락처 이메일 (선택)" type="email" defaultValue={p.email} hint="비워두면 사이트에 안 보여요." />
        </div>
        <TextArea name="skills" label="기술 스택" defaultValue={p.skills.join("\n")} rows={5} hint="한 줄에 하나씩 적어주세요." />
      </Panel>

      <Panel title="자기소개 (About)">
        <Field name="headline" label="제목" defaultValue={p.about.headline} maxLength={100} />
        <TextArea name="paragraphs" label="소개 문단" defaultValue={p.about.paragraphs.join("\n")} rows={5} hint="한 줄이 한 문단이 돼요." />
        <TextArea
          name="thisSemester"
          label="이번 학기에 한 것"
          defaultValue={p.about.thisSemester.map((i) => `${i.label} | ${i.text}`).join("\n")}
          rows={4}
          hint="한 줄에 하나씩 '라벨 | 내용' 형식으로 적어주세요. 예) 팀 프로젝트 | 인증·보안 담당"
        />
        <TextArea name="interests" label="관심 분야" defaultValue={p.about.interests.join("\n")} rows={3} hint="한 줄에 하나씩." />
      </Panel>

      <div className="flex justify-end">
        <SubmitButton label="저장하기" />
      </div>
    </form>
  );
}
