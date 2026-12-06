import { Schema, model, models } from "mongoose";

// 자기소개 정보 — 문서 하나(key: "main")만 씁니다.
// 처음에는 data/profile.ts의 기본값으로 채워지고, 이후엔 관리자 페이지에서 수정합니다.
const profileSchema = new Schema(
  {
    key: { type: String, required: true, unique: true, default: "main" },
    name: { type: String, required: true, trim: true, maxlength: 30 },
    school: { type: String, default: "", maxlength: 60 },
    intro: { type: String, default: "", maxlength: 300 },
    githubUrl: { type: String, default: "", maxlength: 200 },
    email: { type: String, default: "", maxlength: 100 },
    skills: { type: [String], default: [] },
    about: {
      headline: { type: String, default: "", maxlength: 100 },
      paragraphs: { type: [String], default: [] },
      thisSemester: { type: [{ label: String, text: String }], default: [] },
      interests: { type: [String], default: [] },
    },
  },
  { timestamps: true }
);

export const Profile = models.Profile || model("Profile", profileSchema);
