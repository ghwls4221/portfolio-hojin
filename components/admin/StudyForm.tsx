import type { StudyNote } from "@/lib/study";
import { saveStudyAction } from "@/lib/admin-actions";
import { Field, TextArea, Panel } from "@/components/admin/Form";
import { SubmitButton } from "@/components/SubmitButton";

// 공부 기록 추가·수정 폼. note가 있으면 수정, 없으면 새로 추가.
export function StudyForm({ note, subjects = [] }: { note?: StudyNote; subjects?: string[] }) {
  const today = new Date().toISOString().slice(0, 10);

  return (
    <form action={saveStudyAction}>
      {note && <input type="hidden" name="id" value={note.id} />}
      <Panel title={note ? "공부 기록 수정" : "새 공부 기록"}>
        <div className="grid gap-4 sm:grid-cols-[180px_1fr]">
          <Field name="date" label="날짜" type="date" defaultValue={note?.date ?? today} required />
          <div className="flex flex-col gap-1.5">
            <Field
              name="subject"
              label="과목·주제"
              defaultValue={note?.subject}
              required
              maxLength={30}
              placeholder="웹서버보안, 암호학, 정보처리기사, CTF ..."
            />
            {subjects.length > 0 && (
              <p className="text-xs text-mute">지금까지 쓴 과목: {subjects.join(", ")}</p>
            )}
          </div>
        </div>
        <Field name="title" label="제목" defaultValue={note?.title} required maxLength={100} placeholder="XSS는 왜 생기고 어떻게 막을까" />
        <Field
          name="summary"
          label="한 줄 요약 (선택)"
          defaultValue={note?.summary}
          maxLength={200}
          placeholder="목록에 보이는 짧은 설명"
        />
        <TextArea
          name="content"
          label="내용"
          defaultValue={note?.content}
          rows={14}
          maxLength={20000}
          hint="줄바꿈은 그대로 보여요. - 로 시작하면 목록처럼 쓸 수 있어요."
        />
        <div className="grid gap-4 sm:grid-cols-2">
          <TextArea
            name="tags"
            label="태그 (한 줄에 하나, 선택)"
            defaultValue={note?.tags.join("\n")}
            rows={3}
            placeholder={"XSS\n보안"}
          />
          <Field name="link" label="관련 링크 (선택)" defaultValue={note?.link} placeholder="https://..." />
        </div>
        <label className="flex items-center gap-2 text-sm text-ink">
          <input
            type="checkbox"
            name="isPublic"
            defaultChecked={note ? note.isPublic : true}
            className="size-4 accent-[var(--color-link)]"
          />
          공개하기 <span className="text-xs text-mute">(끄면 나만 볼 수 있는 메모가 돼요)</span>
        </label>
        <div className="flex justify-end">
          <SubmitButton label={note ? "수정 저장" : "기록 추가"} />
        </div>
      </Panel>
    </form>
  );
}
