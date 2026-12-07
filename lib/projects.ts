import { connectDB } from "./mongodb";
import { Project as ProjectModel } from "@/models/Project";
import seedData from "@/data/projects.json";

export type ProjectCategory = "course" | "team" | "personal" | "internal";

export type Project = {
  id: string;
  title: string;
  summary: string;
  category: ProjectCategory;
  period: string;
  highlights: string[];
  tech: string[];
  repoUrl: string;
  deployUrl: string;
  image: string;
  links: ProjectLink[];
  order: number;
};

export type ProjectLink = { label: string; url: string };

type ProjectDocLike = Omit<Project, "id"> & { _id: unknown };

function toProject(doc: ProjectDocLike): Project {
  return {
    id: String(doc._id),
    title: doc.title,
    summary: doc.summary,
    category: doc.category,
    period: doc.period ?? "",
    highlights: doc.highlights ?? [],
    tech: doc.tech ?? [],
    repoUrl: doc.repoUrl ?? "",
    deployUrl: doc.deployUrl ?? "",
    image: doc.image ?? "",
    // Mongoose 하위 문서를 Client로 넘길 수 있는 평범한 객체로 변환
    links: (doc.links ?? []).map((l) => ({ label: l.label, url: l.url })),
    order: doc.order ?? 0,
  };
}

// 컬렉션이 비어 있을 때만 data/projects.json 내용을 넣습니다.
// 내용을 고친 뒤 DB에 다시 반영하려면 `npm run seed`를 실행하세요.
async function seedIfEmpty() {
  const count = await ProjectModel.countDocuments();
  if (count > 0) return;
  await ProjectModel.insertMany(seedData);
}

export async function getProjects(): Promise<Project[]> {
  await connectDB();
  await seedIfEmpty();
  const docs = await ProjectModel.find().sort({ order: 1 }).lean();
  return docs.map((doc) => toProject(doc as unknown as ProjectDocLike));
}

export type ProjectInput = Omit<Project, "id">;

export async function getProject(id: string): Promise<Project | null> {
  await connectDB();
  try {
    const doc = await ProjectModel.findById(id).lean();
    return doc ? toProject(doc as unknown as ProjectDocLike) : null;
  } catch {
    return null;
  }
}

// 아래 함수들은 관리자만 호출해야 합니다 — 권한 확인은 Server Action에서 합니다.
export async function createProject(input: ProjectInput) {
  await connectDB();
  await ProjectModel.create(input);
}

export async function updateProject(id: string, input: ProjectInput) {
  await connectDB();
  await ProjectModel.updateOne({ _id: id }, { $set: input }, { runValidators: true });
}

export async function deleteProject(id: string) {
  await connectDB();
  await ProjectModel.deleteOne({ _id: id });
}
