// 관리자 계정 만들기 / 비밀번호 바꾸기
// 실행: npm run create-admin   (.env.local의 MONGODB_URI를 사용합니다)
// 같은 이메일로 다시 실행하면 이름과 비밀번호가 새로 바뀝니다.
import readline from "node:readline";
import bcrypt from "bcryptjs";
import mongoose from "mongoose";

const uri = process.env.MONGODB_URI;
if (!uri) {
  console.error("MONGODB_URI가 없습니다. .env.local을 먼저 만들어주세요.");
  process.exit(1);
}

function ask(question) {
  const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
  return new Promise((resolve) => rl.question(question, (answer) => (rl.close(), resolve(answer.trim()))));
}

// 비밀번호는 화면에 보이지 않게 입력받습니다.
function askHidden(question) {
  return new Promise((resolve) => {
    process.stdout.write(question);
    const stdin = process.stdin;
    let value = "";
    stdin.setRawMode?.(true);
    stdin.resume();
    stdin.setEncoding("utf8");
    const onData = (ch) => {
      if (ch === "\r" || ch === "\n" || ch === "\u0004") {
        stdin.setRawMode?.(false);
        stdin.pause();
        stdin.removeListener("data", onData);
        process.stdout.write("\n");
        resolve(value);
      } else if (ch === "\u0003") {
        process.exit(1); // Ctrl+C
      } else if (ch === "\u007f" || ch === "\b") {
        value = value.slice(0, -1);
      } else {
        value += ch;
      }
    };
    stdin.on("data", onData);
  });
}

const email = (await ask("관리자 이메일: ")).toLowerCase();
const name = (await ask("이름 (예: 정호진): ")) || "관리자";
const password = await askHidden("비밀번호 (10자 이상, 화면에 안 보여요): ");
const again = await askHidden("비밀번호 한 번 더: ");

if (!email.includes("@")) {
  console.error("이메일 형식이 아닙니다.");
  process.exit(1);
}
if (password.length < 10) {
  console.error("비밀번호는 10자 이상이어야 합니다.");
  process.exit(1);
}
if (password !== again) {
  console.error("두 비밀번호가 다릅니다.");
  process.exit(1);
}

await mongoose.connect(uri);
const passwordHash = await bcrypt.hash(password, 12);
const now = new Date();
await mongoose.connection
  .collection("admins")
  .updateOne(
    { email },
    { $set: { email, name, passwordHash, updatedAt: now }, $setOnInsert: { createdAt: now } },
    { upsert: true }
  );
console.log(`관리자 계정을 저장했습니다: ${email}`);
await mongoose.disconnect();
