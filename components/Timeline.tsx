import type { Activity } from "@/lib/activities";
import { ACTIVITY_CATEGORIES } from "@/models/Activity";
import { tagColor } from "@/lib/colors";

// 활동 기록을 이력서 표처럼 한 줄씩 보여줍니다 (날짜 | 분류 | 내용).
export function Timeline({ activities }: { activities: Activity[] }) {
  return (
    <ol className="flex flex-col divide-y divide-hairline">
      {activities.map((a) => (
        <li key={a.id} className="grid gap-1.5 py-3.5 sm:grid-cols-[140px_1fr] sm:gap-6">
          <div className="flex items-center gap-2 text-sm text-mute sm:flex-col sm:items-start sm:gap-1">
            <span className="tabular-nums">{a.date.replace("-", ".")}</span>
            <span className={tagColor(Math.max(0, (ACTIVITY_CATEGORIES as readonly string[]).indexOf(a.category)) + 1)}>
              {a.category}
            </span>
          </div>
          <div className="flex min-w-0 flex-col gap-0.5">
            <p className="font-medium text-ink">
              {a.link ? (
                <a href={a.link} target="_blank" rel="noopener noreferrer" className="hover:text-link hover:underline">
                  {a.title} ↗
                </a>
              ) : (
                a.title
              )}
            </p>
            {a.description && <p className="text-sm leading-6 text-mute">{a.description}</p>}
          </div>
        </li>
      ))}
    </ol>
  );
}
