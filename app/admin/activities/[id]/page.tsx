import Link from "next/link";
import { notFound } from "next/navigation";
import { getActivity } from "@/lib/activities";
import { ActivityForm } from "@/components/admin/ActivityForm";

export default async function EditActivityPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const activity = await getActivity(id);
  if (!activity) notFound();

  return (
    <div className="flex flex-col gap-6">
      <Link href="/admin/activities" className="text-sm text-link hover:underline">
        ‹ 활동 기록
      </Link>
      <ActivityForm activity={activity} />
    </div>
  );
}
