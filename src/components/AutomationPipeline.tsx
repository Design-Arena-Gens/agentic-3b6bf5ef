type PipelineStage = {
  id: string;
  title: string;
  status: "healthy" | "attention" | "at-risk";
  description: string;
  completion: number;
  owners: string[];
};

const statusStyles: Record<
  PipelineStage["status"],
  { badge: string; dot: string; label: string }
> = {
  healthy: {
    badge:
      "border-emerald-500/30 bg-emerald-500/10 text-emerald-200 border text-xs font-medium px-2.5 py-1 rounded-full",
    dot: "h-2 w-2 rounded-full bg-emerald-400",
    label: "Operational",
  },
  attention: {
    badge:
      "border-amber-500/30 bg-amber-500/10 text-amber-200 border text-xs font-medium px-2.5 py-1 rounded-full",
    dot: "h-2 w-2 rounded-full bg-amber-400",
    label: "Needs Attention",
  },
  "at-risk": {
    badge:
      "border-rose-500/30 bg-rose-500/10 text-rose-200 border text-xs font-medium px-2.5 py-1 rounded-full",
    dot: "h-2 w-2 rounded-full bg-rose-400",
    label: "At Risk",
  },
};

type AutomationPipelineProps = {
  stages: PipelineStage[];
};

export function AutomationPipeline({ stages }: AutomationPipelineProps) {
  return (
    <div className="rounded-3xl border border-slate-800 bg-slate-900/60 p-6">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <h3 className="text-lg font-semibold text-white">
          Automation Delivery Pipeline
        </h3>
        <p className="text-sm text-slate-400">
          Continuous monitoring across the full build → launch lifecycle.
        </p>
      </div>
      <div className="mt-6 grid gap-4">
        {stages.map((stage) => {
          const status = statusStyles[stage.status];

          return (
            <div
              key={stage.id}
              className="group flex flex-col gap-4 rounded-2xl border border-slate-800/80 bg-slate-950/20 p-5 transition hover:border-cyan-500/40 hover:bg-slate-900/60 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-slate-800 bg-slate-900 text-sm font-semibold text-cyan-300">
                  {stage.id}
                </div>
                <div>
                  <div className="flex items-center gap-3">
                    <h4 className="text-base font-medium text-white">
                      {stage.title}
                    </h4>
                    <span className={status.badge}>{status.label}</span>
                  </div>
                  <p className="mt-1 text-sm text-slate-400">
                    {stage.description}
                  </p>
                  <div className="mt-3 flex items-center gap-2 text-xs text-slate-400">
                    <div className={status.dot} />
                    {stage.owners.join(", ")}
                  </div>
                </div>
              </div>
              <div className="w-full sm:max-w-[200px]">
                <div className="flex items-center justify-between text-xs text-slate-400">
                  <span>Completion</span>
                  <span>{stage.completion}%</span>
                </div>
                <div className="mt-2 h-2 w-full rounded-full bg-slate-800">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-cyan-400 via-sky-400 to-indigo-400"
                    style={{ width: `${stage.completion}%` }}
                  />
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
