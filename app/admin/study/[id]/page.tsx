import Link from "next/link";
import { notFound } from "next/navigation";
import { getStudyNote, getStudySubjects } from "@/lib/study";
import { StudyForm } from "@/components/admin/StudyForm";

export default async function EditStudyPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const [note, subjects] = await Promise.all([getStudyNote(id), getStudySubjects(true)]);
  if (!note) notFound();

  return (
    <div className="flex flex-col gap-6">
      <Link href="/admin/study" className="text-sm text-link hover:underline">
        ‹ 공부 기록
      </Link>
      <StudyForm note={note} subjects={subjects} />
    </div>
  );
}
