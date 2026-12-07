"use server";
// 관리자 페이지에서 쓰는 Server Action 모음입니다.
// 모든 액션은 맨 앞에서 requireAdmin()으로 로그인 여부를 다시 확인합니다 —
// proxy.ts가 /admin 페이지 진입을 막아도, Server Action은 다른 경로에서도 호출될 수 있기 때문입니다.

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { requireAdmin } from "@/lib/admin";
import { updateProfile, type Profile } from "@/lib/profile";
import { createProject, updateProject, deleteProject, type ProjectInput, type ProjectCategory } from "@/lib/projects";
import { createActivity, updateActivity, deleteActivity, type ActivityInput } from "@/lib/activities";
import { deleteGuestbookEntry } from "@/lib/guestbook";
import { createStudyNote, updateStudyNote, deleteStudyNote, type StudyNoteInput } from "@/lib/study";
import { ACTIVITY_CATEGORIES } from "@/models/Activity";

// ---------- 입력값 정리 도우미 ----------

function text(formData: FormData, key: string, max: number) {
  return String(formData.get(key) ?? "").trim().slice(0, max);
}

// 한 줄에 하나씩 적은 값을 배열로 (빈 줄 제외)
function lines(formData: FormData, key: string, maxItems = 30, maxLen = 200) {
  return String(formData.get(key) ?? "")
    .split(/\r?\n/)
    .map((s) => s.trim().slice(0, maxLen))
    .filter(Boolean)
    .slice(0, maxItems);
}

// "라벨 | 값" 형식의 줄을 짝으로
function pairs(formData: FormData, key: string) {
  return lines(formData, key, 20, 400)
    .map((line) => {
      const [label, ...rest] = line.split("|");
      return { label: (label ?? "").trim(), value: rest.join("|").trim() };
    })
    .filter((p) => p.label && p.value);
}

// 링크로 쓰는 값은 http(s) 주소만 허용합니다.
// "javascript:..." 같은 값이 href에 들어가면 클릭할 때 스크립트가 실행될 수 있기 때문입니다(XSS).
function safeUrl(value: string) {
  return /^https?:\/\//i.test(value) ? value : "";
}

// 스크린샷 이미지는 public 폴더 경로(/로 시작)나 https 주소만 허용합니다.
function safeImage(value: string) {
  if (/^\/[\w\-./]+$/.test(value) && !value.includes("..")) return value;
  return /^https:\/\//i.test(value) ? value : "";
}

function refreshPublicPages() {
  revalidatePath("/", "layout");
}

// ---------- 프로필 ----------

export async function updateProfileAction(formData: FormData) {
  await requireAdmin();

  const name = text(formData, "name", 30);
  if (!name) throw new Error("이름은 비워둘 수 없습니다.");

  const profile: Profile = {
    name,
    school: text(formData, "school", 60),
    intro: text(formData, "intro", 300),
    githubUrl: safeUrl(text(formData, "githubUrl", 200)),
    email: text(formData, "email", 100),
    skills: lines(formData, "skills", 30, 40),
    about: {
      headline: text(formData, "headline", 100),
      paragraphs: lines(formData, "paragraphs", 6, 500),
      thisSemester: pairs(formData, "thisSemester").map((p) => ({ label: p.label.slice(0, 20), text: p.value.slice(0, 200) })),
      interests: lines(formData, "interests", 10, 30),
    },
  };

  await updateProfile(profile);
  refreshPublicPages();
  redirect("/admin/profile?saved=1");
}

// ---------- 프로젝트 ----------

const PROJECT_CATEGORIES: ProjectCategory[] = ["course", "team", "personal", "internal"];

export async function saveProjectAction(formData: FormData) {
  await requireAdmin();

  const id = text(formData, "id", 50);
  const title = text(formData, "title", 100);
  const summary = text(formData, "summary", 500);
  if (!title || !summary) throw new Error("제목과 소개는 꼭 입력해주세요.");

  const categoryInput = text(formData, "category", 20) as ProjectCategory;
  const input: ProjectInput = {
    title,
    summary,
    category: PROJECT_CATEGORIES.includes(categoryInput) ? categoryInput : "personal",
    period: text(formData, "period", 40),
    highlights: lines(formData, "highlights", 15, 200),
    tech: lines(formData, "tech", 20, 40),
    repoUrl: safeUrl(text(formData, "repoUrl", 300)),
    deployUrl: safeUrl(text(formData, "deployUrl", 300)),
    image: safeImage(text(formData, "image", 300)),
    links: pairs(formData, "links")
      .map((p) => ({ label: p.label.slice(0, 20), url: safeUrl(p.value) }))
      .filter((l) => l.url),
    order: Number.isFinite(Number(formData.get("order"))) ? Number(formData.get("order")) : 0,
  };

  if (id) await updateProject(id, input);
  else await createProject(input);

  refreshPublicPages();
  redirect("/admin/projects");
}

export async function deleteProjectAction(formData: FormData) {
  await requireAdmin();
  const id = text(formData, "id", 50);
  if (id) await deleteProject(id);
  refreshPublicPages();
  redirect("/admin/projects");
}

// ---------- 활동 기록 ----------

export async function saveActivityAction(formData: FormData) {
  await requireAdmin();

  const id = text(formData, "id", 50);
  const date = text(formData, "date", 7);
  const title = text(formData, "title", 100);
  if (!/^\d{4}-\d{2}$/.test(date) || !title) throw new Error("날짜(연-월)와 제목은 꼭 입력해주세요.");

  const categoryInput = text(formData, "category", 20);
  const input: ActivityInput = {
    date,
    title,
    description: text(formData, "description", 500),
    category: (ACTIVITY_CATEGORIES as readonly string[]).includes(categoryInput) ? categoryInput : "기타",
    link: safeUrl(text(formData, "link", 300)),
  };

  if (id) await updateActivity(id, input);
  else await createActivity(input);

  refreshPublicPages();
  redirect("/admin/activities");
}

export async function deleteActivityAction(formData: FormData) {
  await requireAdmin();
  const id = text(formData, "id", 50);
  if (id) await deleteActivity(id);
  refreshPublicPages();
  redirect("/admin/activities");
}

// ---------- 공부 기록 ----------

export async function saveStudyAction(formData: FormData) {
  await requireAdmin();

  const id = text(formData, "id", 50);
  const date = text(formData, "date", 10);
  const title = text(formData, "title", 100);
  const subject = text(formData, "subject", 30);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || !title || !subject) {
    throw new Error("날짜, 과목, 제목은 꼭 입력해주세요.");
  }

  const input: StudyNoteInput = {
    date,
    title,
    subject,
    summary: text(formData, "summary", 200),
    content: String(formData.get("content") ?? "").slice(0, 20000),
    tags: [...new Set(lines(formData, "tags", 10, 30).map((t) => t.replace(/^#/, "")))].filter(Boolean),
    link: safeUrl(text(formData, "link", 300)),
    isPublic: formData.get("isPublic") === "on",
  };

  if (id) await updateStudyNote(id, input);
  else await createStudyNote(input);

  revalidatePath("/study", "layout");
  refreshPublicPages();
  redirect("/admin/study");
}

export async function deleteStudyAction(formData: FormData) {
  await requireAdmin();
  const id = text(formData, "id", 50);
  if (id) await deleteStudyNote(id);
  refreshPublicPages();
  redirect("/admin/study");
}

// ---------- 방명록 ----------

export async function deleteGuestbookAction(formData: FormData) {
  await requireAdmin();
  const id = text(formData, "id", 50);
  if (id) await deleteGuestbookEntry(id);
  revalidatePath("/guestbook");
  redirect("/admin/guestbook");
}
