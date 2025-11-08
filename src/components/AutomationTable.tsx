type Automation = {
  name: string;
  client: string;
  owner: string;
  status: "active" | "paused" | "building";
  runsThisWeek: number;
  avgSavings: string;
};

const statusBadge: Record<Automation["status"], string> = {
  active:
    "text-emerald-300 bg-emerald-500/10 border border-emerald-500/30 rounded-full px-3 py-1 text-xs font-medium",
  paused:
    "text-slate-300 bg-slate-500/10 border border-slate-500/30 rounded-full px-3 py-1 text-xs font-medium",
  building:
    "text-amber-300 bg-amber-500/10 border border-amber-500/30 rounded-full px-3 py-1 text-xs font-medium",
};

type AutomationTableProps = {
  automations: Automation[];
};

export function AutomationTable({ automations }: AutomationTableProps) {
  return (
    <div className="rounded-3xl border border-slate-800 bg-slate-900/60 p-6">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h3 className="text-lg font-semibold text-white">Active Automations</h3>
          <p className="text-sm text-slate-400">
            Track performance and efficiency across client builds.
          </p>
        </div>
        <button className="inline-flex items-center gap-2 rounded-full bg-cyan-500/20 px-4 py-2 text-sm font-medium text-cyan-200 shadow-sm transition hover:bg-cyan-500/30">
          <span className="text-lg leading-none">＋</span>
          New automation
        </button>
      </div>
      <div className="mt-6 overflow-hidden rounded-2xl border border-slate-800/80">
        <table className="min-w-full divide-y divide-slate-800/60">
          <thead className="bg-slate-900/80">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wide text-slate-400">
                Automation
              </th>
              <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wide text-slate-400">
                Client
              </th>
              <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wide text-slate-400">
                Owner
              </th>
              <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wide text-slate-400">
                Weekly runs
              </th>
              <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wide text-slate-400">
                Avg. savings
              </th>
              <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wide text-slate-400">
                Status
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/60 bg-slate-950/30 text-sm">
            {automations.map((automation) => (
              <tr key={automation.name} className="transition hover:bg-slate-900/60">
                <td className="whitespace-nowrap px-6 py-4 text-white">
                  {automation.name}
                </td>
                <td className="whitespace-nowrap px-6 py-4 text-slate-300">
                  {automation.client}
                </td>
                <td className="whitespace-nowrap px-6 py-4 text-slate-300">
                  {automation.owner}
                </td>
                <td className="whitespace-nowrap px-6 py-4 text-slate-300">
                  {automation.runsThisWeek}
                </td>
                <td className="whitespace-nowrap px-6 py-4 text-emerald-300">
                  {automation.avgSavings}
                </td>
                <td className="whitespace-nowrap px-6 py-4">
                  <span className={statusBadge[automation.status]}>
                    {automation.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
