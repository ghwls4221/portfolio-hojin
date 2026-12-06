import type { ReactNode } from "react";

// 이력서의 한 칸 — 제목 + 얇은 구분선 + 내용
export function Section({
  id,
  title,
  action,
  children,
}: {
  id?: string;
  title: string;
  action?: ReactNode;
  children: ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-16">
      <div className="mb-4 flex items-end justify-between gap-4 border-b border-hairline pb-2">
        <h2 className="text-xl font-bold tracking-tight text-ink">{title}</h2>
        {action}
      </div>
      {children}
    </section>
  );
}
