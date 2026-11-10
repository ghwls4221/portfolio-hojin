import { Schema, model, models } from "mongoose";

// 활동 기록(타임라인) — 수업, 프로젝트, 자격증, 수상, 대외활동 등을 날짜별로 쌓아 두는 곳입니다.
// 나중에 이력서·자기소개서를 쓸 때 그대로 꺼내 쓸 수 있게 정리해 둡니다.
export const ACTIVITY_CATEGORIES = ["학습", "프로젝트", "자격증", "수상", "대외활동", "기타"] as const;

const activitySchema = new Schema(
  {
    date: { type: String, required: true, match: /^\d{4}-\d{2}$/ }, // "2026-10" 형식
    title: { type: String, required: true, trim: true, maxlength: 100 },
    description: { type: String, default: "", maxlength: 500 },
    category: { type: String, enum: ACTIVITY_CATEGORIES, default: "학습" },
    link: { type: String, default: "", maxlength: 300 },
  },
  { timestamps: true }
);

export const Activity = models.Activity || model("Activity", activitySchema);
