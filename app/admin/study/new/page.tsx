import Link from "next/link";
import { getStudySubjects } from "@/lib/study";
import { StudyForm } from "@/components/admin/StudyForm";

export default async function NewStudyPage() {
  const subjects = await getStudySubjects(true);
  return (
    <div className="flex flex-col gap-6">
      <Link href="/admin/study" className="text-sm text-link hover:underline">
        ‹ 공부 기록
      </Link>
      <StudyForm subjects={subjects} />
    </div>
  );
}
