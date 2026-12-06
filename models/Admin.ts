import { Schema, model, models } from "mongoose";

// 포트폴리오 관리자(=나) 계정입니다. 회원가입 화면은 일부러 만들지 않았고,
// `npm run create-admin` 스크립트로만 만들 수 있습니다. 가입 화면이 없으면
// 다른 사람이 계정을 만들어 들어올 통로 자체가 없어집니다.
// 비밀번호는 bcrypt 해시(passwordHash)로만 저장합니다.
const adminSchema = new Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, trim: true, lowercase: true },
    passwordHash: { type: String, required: true },
  },
  { timestamps: true }
);

export const Admin = models.Admin || model("Admin", adminSchema);
