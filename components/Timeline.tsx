import type { Activity } from "@/lib/activities";
import { ACTIVITY_CATEGORIES } from "@/models/Activity";
import { tagColor } from "@/lib/colors";

// 활동 기록을 연도별로 묶어 세로 타임라인으로 보여줍니다.
export function Timeline({ activities }: { activities: Activity[] }) {
  const years = [...new Set(activities.map((a) => a.date.slice(0, 4)))];

  return (
    <div className="flex flex-col gap-10 rounded-[28px] bg-card p-8 shadow-[0_2px_24px_rgba(0,0,0,0.06)] sm:p-12">
      {years.map((year) => (
        <div key={year} className="flex flex-col gap-5">
          <p className="text-sm font-semibold tabular-nums text-mute">{year}</p>
          <ol className="flex flex-col gap-6 border-l border-hairline pl-6">
            {activities
              .filter((a) => a.date.startsWith(year))
              .map((a) => (
                <li key={a.id} className="relative flex flex-col gap-1.5">
                  <span aria-hidden className="absolute -left-[29px] top-2 size-2.5 rounded-full bg-violet-500" />
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs tabular-nums text-mute">{a.date.slice(5)}월</span>
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${tagColor(
                        Math.max(0, (ACTIVITY_CATEGORIES as readonly string[]).indexOf(a.category))
                      )}`}
                    >
                      {a.category}
                    </span>
                  </div>
                  <p className="font-semibold text-ink">
                    {a.link ? (
                      <a href={a.link} target="_blank" rel="noopener noreferrer" className="hover:text-link hover:underline">
                        {a.title} ›
                      </a>
                    ) : (
                      a.title
                    )}
                  </p>
                  {a.description && <p className="text-sm leading-6 text-mute">{a.description}</p>}
                </li>
              ))}
          </ol>
        </div>
      ))}
    </div>
  );
}
