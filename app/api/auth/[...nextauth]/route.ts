// Auth.js가 쓰는 로그인·세션 요청(/api/auth/...)을 모두 이 파일 하나가 처리합니다 (catch-all 라우팅).
import { handlers } from "@/auth";

export const { GET, POST } = handlers;
