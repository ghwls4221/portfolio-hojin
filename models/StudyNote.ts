import { Schema, model, models } from "mongoose";

// 공부 기록 — 수업·자격증·CTF 등에서 배운 내용을 글로 정리해 두는 곳입니다.
// isPublic이 false인 글은 관리자만 볼 수 있습니다(개인 메모용).
const studyNoteSchema = new Schema(
  {
    date: { type: String, required: true, match: /^\d{4}-\d{2}-\d{2}$/ }, // "2026-11-25"
    title: { type: String, required: true, trim: true, maxlength: 100 },
    subject: { type: String, required: true, trim: true, maxlength: 30 }, // 과목·주제 (예: 웹서버보안)
    summary: { type: String, default: "", maxlength: 200 },
    content: { type: String, default: "", maxlength: 20000 },
    tags: { type: [String], default: [] },
    link: { type: String, default: "", maxlength: 300 },
    isPublic: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export const StudyNote = models.StudyNote || model("StudyNote", studyNoteSchema);
