# 정호진 포트폴리오 (Next.js + MongoDB)

웹서버보안프로그래밍 수업에서 시작한 개인 포트폴리오입니다. 관리자 페이지에서 내용을 직접 고칠 수 있어서, 코드를 건드리지 않고 취업 준비까지 계속 쓸 수 있게 만들었습니다.

- 홈(`/`): 자기소개, About, 프로젝트, **활동 기록 타임라인**
- 방명록(`/guestbook`): 방문자가 남긴 글 (MongoDB 저장)
- **관리자(`/admin`)**: 나만 로그인해서 프로필·프로젝트·활동 기록·방명록 관리

## 관리자 사용법

### 1) 관리자 계정 만들기 (처음 한 번)
이 폴더에서 터미널을 열고:
```bash
npm run create-admin
```
이메일, 이름, 비밀번호(10자 이상, 화면에 안 보임)를 입력하면 `admins` 컬렉션에 저장됩니다.
비밀번호는 bcrypt 해시로만 저장되고, 같은 이메일로 다시 실행하면 비밀번호가 바뀝니다.
회원가입 화면은 일부러 만들지 않았습니다 — 다른 사람이 계정을 만들 통로를 없애기 위해서입니다.

### 2) 로그인
`/login`에서 로그인 → `/admin`으로 이동. 로그인하면 헤더에 파란 **관리** 버튼이 생깁니다.

### 3) 할 수 있는 것
| 메뉴 | 내용 |
|---|---|
| 프로필 | 이름, 한 줄 소개, 기술 스택, GitHub, 이메일, About 문단, 이번 학기에 한 것, 관심 분야 |
| 프로젝트 | 추가·수정·삭제, 순서, 배포·저장소 링크, 스크린샷, 바로가기, 사용 기술, 내가 한 일 |
| 활동 기록 | 날짜(연-월)별 학습·프로젝트·자격증·수상·대외활동 — 이력서/자기소개서 재료 |
| 방명록 | 스팸·부적절한 글 삭제 |

저장하면 공개 사이트에 바로 반영됩니다 (다시 배포할 필요 없음).
여러 줄로 입력하는 칸은 **한 줄에 하나씩**, 바로가기·이번 학기에 한 것은 **`라벨 | 내용`** 형식입니다.

### 보안 메모
- `/admin`은 `proxy.ts`가 로그인 안 한 요청을 `/login`으로 보내고, 모든 관리자 Server Action이 `requireAdmin()`으로 한 번 더 확인합니다(심층 방어).
- 링크 칸에는 `http(s)://` 주소만 저장됩니다 — `javascript:` 같은 값은 버려서 XSS를 막습니다.
- 로그인 실패 시 이메일이 없는지/비밀번호가 틀렸는지 구분하지 않습니다(계정 열거 방지).

## Vercel 환경변수
| 이름 | 값 |
|---|---|
| `MONGODB_URI` | `.env.local`과 같은 값 |
| `AUTH_SECRET` | `.env.local`과 같은 값 (관리자 로그인 세션 서명 키) |

`data/profile.ts`, `data/projects.json`은 DB가 비어 있을 때 처음 한 번 채우는 기본값입니다. 이후 수정은 관리자 페이지에서 하세요.

## 1. MongoDB Atlas 준비
6주차 과제 때 만든 클러스터를 그대로 써도 됩니다.
1. https://cloud.mongodb.com 로그인 → 클러스터의 **Connect → Drivers**에서 연결 문자열 복사
2. 연결 문자열의 `/?` 앞에 DB 이름을 넣습니다: `...mongodb.net/portfolio?retryWrites=...`
3. **Network Access**에 `0.0.0.0/0`이 있는지 확인합니다 (Vercel 서버 IP가 계속 바뀌기 때문)
4. `.env.local.example`을 `.env.local`로 복사하고 `MONGODB_URI=`에 붙여넣습니다

## 2. 로컬 실행
```bash
npm install
npm run dev
```
http://localhost:3000 접속 → 프로젝트 목록이 보이면 DB 연결 성공입니다.

## 3. GitHub에 올리기
GitHub에서 빈 저장소(`portfolio-학번`)를 만든 뒤:
```bash
git init
git add .
git commit -m "포트폴리오 초안"
git branch -M main
git remote add origin https://github.com/<아이디>/portfolio-<학번>.git
git push -u origin main
```
`.env.local`은 `.gitignore`에 들어 있어 올라가지 않습니다. `git status`로 한 번 더 확인하세요.

## 4. Vercel 배포
1. https://vercel.com → GitHub 계정으로 로그인 → **Add New → Project**
2. `portfolio-학번` 저장소 **Import**
3. **Environment Variables**에 `MONGODB_URI` = (`.env.local`과 같은 값) 추가
4. **Deploy** → 발급된 `https://....vercel.app` 주소가 배포 주소입니다

이후에는 `git push`만 하면 Vercel이 자동으로 다시 배포합니다.
