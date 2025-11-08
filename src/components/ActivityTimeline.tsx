import { twMerge } from "tailwind-merge";

type Activity = {
  time: string;
  actor: string;
  action: string;
  detail: string;
  intent?: "success" | "warning" | "neutral";
};

type ActivityTimelineProps = {
  items: Activity[];
};

const indicatorStyles: Record<
  NonNullable<Activity["intent"]>,
  string
> = {
  success: "bg-emerald-400",
  warning: "bg-amber-400",
  neutral: "bg-cyan-400",
};

export function ActivityTimeline({ items }: ActivityTimelineProps) {
  return (
    <div className="rounded-3xl border border-slate-800 bg-slate-900/60 p-6">
      <h3 className="text-lg font-semibold text-white">Live activity</h3>
      <p className="text-sm text-slate-400">
        Stream of updates from agents, human collaborators, and automations.
      </p>
      <ol className="mt-6 space-y-6 border-l border-slate-800 pl-6">
        {items.map((item, index) => (
          <li key={`${item.time}-${index}`} className="relative">
            <div
              className={twMerge(
                "absolute -left-[31px] h-2.5 w-2.5 rounded-full border-2 border-slate-900 bg-cyan-400",
                item.intent ? indicatorStyles[item.intent] : ""
              )}
            />
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-sm font-medium text-white">
                  {item.actor}{" "}
                  <span className="text-slate-400 font-normal">
                    {item.action}
                  </span>
                </p>
                <p className="mt-1 text-sm text-slate-400">{item.detail}</p>
              </div>
              <span className="text-xs text-slate-500">{item.time}</span>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
