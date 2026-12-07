import type { ReactNode } from "react";

// 이력서의 한 칸 — (명령 한 줄) + 제목 + 얇은 구분선 + 내용
// cmd를 주면 제목 위에 터미널 명령처럼 한 줄 보여줍니다 (예: "ls ./projects")
export function Section({
  id,
  title,
  cmd,
  action,
  children,
}: {
  id?: string;
  title: string;
  cmd?: string;
  action?: ReactNode;
  children: ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-16">
      <div className="mb-4 flex items-end justify-between gap-4 border-b border-hairline pb-2">
        <div className="flex flex-col gap-1">
          {cmd && (
            <p className="font-mono text-xs text-mute">
              <span className="text-link">$</span> {cmd}
            </p>
          )}
          <h2 className="text-xl font-bold tracking-tight text-ink">
            <span className="mr-1.5 font-mono text-link">#</span>
            {title}
          </h2>
        </div>
        {action}
      </div>
      {children}
    </section>
  );
}
