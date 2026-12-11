import { connectDB } from "./mongodb";
import { Activity as ActivityModel } from "@/models/Activity";

export type Activity = {
  id: string;
  date: string; // "2026-10"
  title: string;
  description: string;
  category: string;
  link: string;
};

export type ActivityInput = Omit<Activity, "id">;

type ActivityDocLike = ActivityInput & { _id: unknown };

function toActivity(doc: ActivityDocLike): Activity {
  return {
    id: String(doc._id),
    date: doc.date,
    title: doc.title,
    description: doc.description ?? "",
    category: doc.category ?? "기타",
    link: doc.link ?? "",
  };
}

// 이번 학기에 한 것들로 처음 한 번만 채워 둡니다. 이후엔 관리자 페이지에서 추가·수정합니다.
const SEED: ActivityInput[] = [
  { date: "2026-09", title: "웹서버보안프로그래밍 수강 시작", description: "Next.js 16, MongoDB, Auth.js로 풀스택 웹 개발과 보안을 함께 배우기 시작했습니다.", category: "학습", link: "" },
  { date: "2026-10", title: "수업 실습 사이트 배포 (과제 #1~#5)", description: "공지사항 게시판에 카테고리·조회수, 회원가입·로그인(bcrypt, JWT)을 구현하고 Vercel에 배포했습니다.", category: "프로젝트", link: "https://wss-2026.vercel.app" },
  { date: "2026-10", title: "팀 프로젝트 Secure Commerce Platform — DB 모델링·쿠폰 설계, 회의 기록 담당", description: "회원·상품·장바구니·쿠폰·주문 데이터 구조와 쿠폰 사용 규칙 설계를 맡고, 팀 회의를 기록했습니다.", category: "프로젝트", link: "" },
  { date: "2026-10", title: "개인 포트폴리오 사이트 배포", description: "프로젝트 목록과 방명록을 MongoDB에 저장하는 포트폴리오를 만들었습니다.", category: "프로젝트", link: "https://portfolio-hojin-kappa.vercel.app" },
  { date: "2026-11", title: "권한(RBAC)·장바구니·주문 기능 구현", description: "9~11주차 내용을 실습 사이트에 합쳐 본인 글만 삭제, 본인 주문만 조회(IDOR 방지)를 적용했습니다.", category: "학습", link: "" },
];

async function seedIfEmpty() {
  const count = await ActivityModel.countDocuments();
  if (count === 0) await ActivityModel.insertMany(SEED);
}

// 최신순 (같은 달이면 나중에 추가한 것이 위로)
export async function getActivities(): Promise<Activity[]> {
  await connectDB();
  await seedIfEmpty();
  const docs = await ActivityModel.find().sort({ date: -1, createdAt: -1 }).lean<ActivityDocLike[]>();
  return docs.map(toActivity);
}

export async function getActivity(id: string): Promise<Activity | null> {
  await connectDB();
  try {
    const doc = await ActivityModel.findById(id).lean<ActivityDocLike | null>();
    return doc ? toActivity(doc) : null;
  } catch {
    return null;
  }
}

// 아래 함수들은 관리자만 호출해야 합니다 — 권한 확인은 Server Action에서 합니다.
export async function createActivity(input: ActivityInput) {
  await connectDB();
  await ActivityModel.create(input);
}

export async function updateActivity(id: string, input: ActivityInput) {
  await connectDB();
  await ActivityModel.updateOne({ _id: id }, { $set: input }, { runValidators: true });
}

export async function deleteActivity(id: string) {
  await connectDB();
  await ActivityModel.deleteOne({ _id: id });
}
