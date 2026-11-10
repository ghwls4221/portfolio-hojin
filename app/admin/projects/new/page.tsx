import Link from "next/link";
import { ProjectForm } from "@/components/admin/ProjectForm";

export default function NewProjectPage() {
  return (
    <div className="flex flex-col gap-6">
      <Link href="/admin/projects" className="text-sm text-link hover:underline">
        ‹ 프로젝트 목록
      </Link>
      <h1 className="text-3xl font-semibold tracking-tight text-ink">새 프로젝트</h1>
      <ProjectForm />
    </div>
  );
}
