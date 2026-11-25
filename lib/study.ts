import { connectDB } from "./mongodb";
import { StudyNote as StudyNoteModel } from "@/models/StudyNote";

export type StudyNote = {
  id: string;
  date: string; // "2026-11-25"
  title: string;
  subject: string;
  summary: string;
  content: string;
  tags: string[];
  link: string;
  isPublic: boolean;
};

export type StudyNoteInput = Omit<StudyNote, "id">;

type StudyDocLike = StudyNoteInput & { _id: unknown };

function toNote(doc: StudyDocLike): StudyNote {
  return {
    id: String(doc._id),
    date: doc.date,
    title: doc.title,
    subject: doc.subject,
    summary: doc.summary ?? "",
    content: doc.content ?? "",
    tags: doc.tags ?? [],
    link: doc.link ?? "",
    isPublic: doc.isPublic !== false,
  };
}

// 처음 한 번만 들어가는 예시 글입니다. 관리자 페이지에서 고치거나 지우면 됩니다.
const SEED: StudyNoteInput[] = [
  {
    date: "2026-10-13",
    title: "비밀번호는 왜 해시로 저장할까 (bcrypt)",
    subject: "웹서버보안",
    summary: "평문 저장의 위험과 bcrypt의 salt·cost 개념 정리",
    content:
      "DB가 유출돼도 원래 비밀번호를 알 수 없게 하려고 해시로 저장한다.\n\n" +
      "- bcrypt는 매번 다른 salt를 붙여서 같은 비밀번호도 해시 값이 다르다 → 레인보우 테이블 공격을 막는다.\n" +
      "- cost(반복 횟수)를 올리면 해시 한 번 계산이 느려져 무차별 대입이 어려워진다.\n" +
      "- 로그인할 때는 복호화하지 않고 bcrypt.compare()로 입력값을 다시 해시해서 비교한다.\n" +
      "- bcrypt는 72바이트까지만 쓰므로 너무 긴 비밀번호는 미리 길이를 검사한다.",
    tags: ["bcrypt", "인증", "Next.js"],
    link: "",
    isPublic: true,
  },
  {
    date: "2026-10-20",
    title: "JWT 세션과 Auth.js 콜백 흐름",
    subject: "웹서버보안",
    summary: "authorize → jwt → session 콜백으로 사용자 정보가 옮겨지는 과정",
    content:
      "1. authorize(): 이메일·비밀번호를 확인하고 사용자 정보를 반환한다 (passwordHash는 절대 넣지 않는다).\n" +
      "2. jwt 콜백: 로그인 순간의 user 정보를 토큰에 옮겨 담는다 (id, role).\n" +
      "3. session 콜백: 토큰 값을 화면에서 쓰는 session.user로 옮긴다.\n\n" +
      "토큰은 AUTH_SECRET으로 서명되므로 사용자가 내용을 바꾸면 검증에 실패한다. 그래서 AUTH_SECRET은 코드에 적지 않고 환경변수로만 관리한다.",
    tags: ["JWT", "Auth.js", "세션"],
    link: "",
    isPublic: true,
  },
  {
    date: "2026-11-10",
    title: "IDOR — 남의 주문을 주소만 바꿔서 볼 수 있다면",
    subject: "웹서버보안",
    summary: "로그인 확인만으로는 부족하고 '이 데이터의 주인인지'까지 확인해야 한다",
    content:
      "/orders/[id]에서 id만 바꿔 다른 사람 주문을 볼 수 있으면 IDOR 취약점이다.\n\n" +
      "- 조회할 때 { _id: id, userId: 로그인한 사용자 id } 조건으로 같이 찾는다.\n" +
      "- 남의 데이터면 403 대신 404를 보여 줘서 그런 주문이 있는지조차 알려 주지 않는다.\n" +
      "- 버튼을 숨기는 건 화면일 뿐이고, 진짜 확인은 서버(Server Action, 페이지)에서 해야 한다.",
    tags: ["IDOR", "인가", "RBAC"],
    link: "https://wss-2026.vercel.app",
    isPublic: true,
  },
];

async function seedIfEmpty() {
  const count = await StudyNoteModel.countDocuments();
  if (count === 0) await StudyNoteModel.insertMany(SEED);
}

// 최신순. includePrivate가 true일 때만(관리자) 비공개 글도 포함합니다.
export async function getStudyNotes(options: { includePrivate?: boolean; subject?: string; limit?: number } = {}) {
  await connectDB();
  await seedIfEmpty();
  const filter: Record<string, unknown> = {};
  if (!options.includePrivate) filter.isPublic = { $ne: false };
  if (options.subject) filter.subject = options.subject;
  let query = StudyNoteModel.find(filter).sort({ date: -1, createdAt: -1 });
  if (options.limit) query = query.limit(options.limit);
  const docs = await query.lean<StudyDocLike[]>();
  return docs.map(toNote);
}

// 공개 글에 있는 과목 목록 (필터 버튼용)
export async function getStudySubjects(includePrivate = false): Promise<string[]> {
  await connectDB();
  const subjects = await StudyNoteModel.distinct("subject", includePrivate ? {} : { isPublic: { $ne: false } });
  return (subjects as string[]).sort((a, b) => a.localeCompare(b, "ko"));
}

export async function getStudyNote(id: string): Promise<StudyNote | null> {
  await connectDB();
  try {
    const doc = await StudyNoteModel.findById(id).lean<StudyDocLike | null>();
    return doc ? toNote(doc) : null;
  } catch {
    return null; // 형식이 잘못된 id
  }
}

// 아래 함수들은 관리자만 호출해야 합니다 — 권한 확인은 Server Action에서 합니다.
export async function createStudyNote(input: StudyNoteInput) {
  await connectDB();
  await StudyNoteModel.create(input);
}

export async function updateStudyNote(id: string, input: StudyNoteInput) {
  await connectDB();
  await StudyNoteModel.updateOne({ _id: id }, { $set: input }, { runValidators: true });
}

export async function deleteStudyNote(id: string) {
  await connectDB();
  await StudyNoteModel.deleteOne({ _id: id });
}
