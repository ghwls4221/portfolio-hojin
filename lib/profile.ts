import { connectDB } from "./mongodb";
import { Profile as ProfileModel } from "@/models/Profile";
import { profile as defaultProfile } from "@/data/profile";

export type SemesterItem = { label: string; text: string };

export type Profile = {
  name: string;
  school: string;
  intro: string;
  githubUrl: string;
  email: string;
  skills: string[];
  about: {
    headline: string;
    paragraphs: string[];
    thisSemester: SemesterItem[];
    interests: string[];
  };
};

type ProfileDocLike = Partial<Profile> & { about?: Partial<Profile["about"]> };

function toProfile(doc: ProfileDocLike): Profile {
  return {
    name: doc.name ?? defaultProfile.name,
    school: doc.school ?? "",
    intro: doc.intro ?? "",
    githubUrl: doc.githubUrl ?? "",
    email: doc.email ?? "",
    skills: [...(doc.skills ?? [])],
    about: {
      headline: doc.about?.headline ?? "",
      paragraphs: [...(doc.about?.paragraphs ?? [])],
      // Mongoose 하위 문서를 평범한 객체로 바꿔야 화면(Client)으로 넘길 수 있습니다.
      thisSemester: (doc.about?.thisSemester ?? []).map((i) => ({ label: i.label, text: i.text })),
      interests: [...(doc.about?.interests ?? [])],
    },
  };
}

// DB에 프로필이 없으면 data/profile.ts의 기본값으로 처음 한 번 채웁니다.
export async function getProfile(): Promise<Profile> {
  await connectDB();
  let doc = await ProfileModel.findOne({ key: "main" }).lean<ProfileDocLike>();
  if (!doc) {
    await ProfileModel.create({ key: "main", ...defaultProfile });
    doc = await ProfileModel.findOne({ key: "main" }).lean<ProfileDocLike>();
  }
  return toProfile(doc ?? defaultProfile);
}

// 관리자만 호출해야 합니다 — 권한 확인은 호출하는 Server Action에서 합니다.
export async function updateProfile(input: Profile) {
  await connectDB();
  await ProfileModel.updateOne({ key: "main" }, { $set: input }, { upsert: true, runValidators: true });
}
