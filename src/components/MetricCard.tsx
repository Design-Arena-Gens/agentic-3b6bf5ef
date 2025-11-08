type MetricCardProps = {
  label: string;
  value: string;
  sublabel: string;
  trend: {
    value: string;
    isPositive: boolean;
  };
};

export function MetricCard({ label, value, sublabel, trend }: MetricCardProps) {
  return (
    <div className="group relative overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/60 p-5 transition-all hover:border-cyan-400/50 hover:bg-slate-900">
      <div className="absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-cyan-500/0 via-cyan-500/50 to-cyan-500/0 opacity-0 transition group-hover:opacity-100" />
      <p className="text-xs uppercase tracking-wide text-slate-400">{label}</p>
      <div className="mt-3 flex items-end justify-between">
        <div>
          <p className="text-3xl font-semibold text-white">{value}</p>
          <p className="text-sm text-slate-400">{sublabel}</p>
        </div>
        <span
          className={`rounded-full border px-3 py-1 text-xs font-medium ${
            trend.isPositive
              ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-300"
              : "border-rose-500/40 bg-rose-500/10 text-rose-300"
          }`}
        >
          {trend.isPositive ? "+" : "-"}
          {trend.value}
        </span>
      </div>
    </div>
  );
}
