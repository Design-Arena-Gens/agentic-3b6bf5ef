type Impact = {
  client: string;
  workflows: number;
  savings: number;
  satisfaction: number;
};

type ClientImpactProps = {
  impact: Impact[];
};

export function ClientImpact({ impact }: ClientImpactProps) {
  const maxSavings = Math.max(...impact.map((item) => item.savings));

  return (
    <div className="rounded-3xl border border-slate-800 bg-slate-900/60 p-6">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h3 className="text-lg font-semibold text-white">Client impact</h3>
          <p className="text-sm text-slate-400">
            Visualizing automation footprint, savings, and satisfaction.
          </p>
        </div>
      </div>
      <div className="mt-6 space-y-4">
        {impact.map((client) => (
          <div
            key={client.client}
            className="rounded-2xl border border-slate-800/70 bg-slate-950/30 p-4"
          >
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-sm font-medium text-white">{client.client}</p>
                <p className="text-xs uppercase tracking-wide text-slate-500">
                  {client.workflows} workflows live
                </p>
              </div>
              <div className="flex items-center gap-4 text-xs text-slate-400">
                <span>
                  Savings <span className="text-emerald-300">${client.savings}k</span>
                </span>
                <span>
                  CSAT <span className="text-cyan-300">{client.satisfaction}%</span>
                </span>
              </div>
            </div>
            <div className="mt-4 space-y-2">
              <div className="text-xs uppercase tracking-wide text-slate-500">
                ROI vs. portfolio
              </div>
              <div className="h-3 w-full overflow-hidden rounded-full bg-slate-800">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-emerald-400 via-cyan-400 to-indigo-400"
                  style={{ width: `${(client.savings / maxSavings) * 100}%` }}
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
