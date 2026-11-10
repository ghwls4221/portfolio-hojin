import Link from "next/link";
import { notFound } from "next/navigation";
import { getProject } from "@/lib/projects";
import { ProjectForm } from "@/components/admin/ProjectForm";

export default async function EditProjectPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const project = await getProject(id);
  if (!project) notFound();

  return (
    <div className="flex flex-col gap-6">
      <Link href="/admin/projects" className="text-sm text-link hover:underline">
        ‹ 프로젝트 목록
      </Link>
      <h1 className="text-3xl font-semibold tracking-tight text-ink">프로젝트 수정</h1>
      <ProjectForm project={project} />
    </div>
  );
}
