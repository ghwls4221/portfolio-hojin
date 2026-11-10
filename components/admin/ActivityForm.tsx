import type { Activity } from "@/lib/activities";
import { saveActivityAction } from "@/lib/admin-actions";
import { ACTIVITY_CATEGORIES } from "@/models/Activity";
import { Field, TextArea, Select, Panel } from "@/components/admin/Form";
import { SubmitButton } from "@/components/SubmitButton";

// 활동 기록 추가·수정 폼. activity가 있으면 수정, 없으면 새로 추가.
export function ActivityForm({ activity }: { activity?: Activity }) {
  const thisMonth = new Date().toISOString().slice(0, 7);

  return (
    <form action={saveActivityAction}>
      {activity && <input type="hidden" name="id" value={activity.id} />}
      <Panel title={activity ? "기록 수정" : "새 기록 추가"}>
        <div className="grid gap-4 sm:grid-cols-[160px_160px_1fr]">
          <Field name="date" label="날짜" type="month" defaultValue={activity?.date ?? thisMonth} required />
          <Select
            name="category"
            label="분류"
            options={ACTIVITY_CATEGORIES.map((c) => ({ value: c, label: c }))}
            defaultValue={activity?.category ?? "학습"}
          />
          <Field name="title" label="제목" defaultValue={activity?.title} required maxLength={100} placeholder="정보처리기사 필기 합격" />
        </div>
        <TextArea
          name="description"
          label="설명 (선택)"
          defaultValue={activity?.description}
          rows={2}
          maxLength={500}
          hint="무엇을 했고 무엇을 배웠는지 한두 문장. 나중에 자기소개서 쓸 때 그대로 쓸 수 있어요."
        />
        <Field name="link" label="관련 링크 (선택)" defaultValue={activity?.link} placeholder="https://..." />
        <div className="flex justify-end">
          <SubmitButton label={activity ? "수정 저장" : "기록 추가"} />
        </div>
      </Panel>
    </form>
  );
}
