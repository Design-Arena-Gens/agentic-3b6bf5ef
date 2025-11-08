import { ActivityTimeline } from "@/components/ActivityTimeline";
import { AutomationPipeline } from "@/components/AutomationPipeline";
import { AutomationTable } from "@/components/AutomationTable";
import { ClientImpact } from "@/components/ClientImpact";
import { MetricCard } from "@/components/MetricCard";

const metricCards = [
  {
    label: "Active Automations",
    value: "48",
    sublabel: "Across 16 client accounts",
    trend: { value: "12%", isPositive: true },
  },
  {
    label: "Average Response Time",
    value: "1.4m",
    sublabel: "Agent + automation blended SLA",
    trend: { value: "18%", isPositive: true },
  },
  {
    label: "Monthly Recurring Revenue",
    value: "$218K",
    sublabel: "Projected for current cycle",
    trend: { value: "9%", isPositive: true },
  },
  {
    label: "Team Utilization",
    value: "67%",
    sublabel: "Agent capacity w/ automation assist",
    trend: { value: "5%", isPositive: false },
  },
];

const pipelineStages = [
  {
    id: "01",
    title: "Discovery & Audit",
    status: "healthy" as const,
    description: "Use Compass AI to mine workflows & verify automation fit.",
    completion: 92,
    owners: ["Compass AI", "Maya (CX Strategist)"],
  },
  {
    id: "02",
    title: "Workflow Design",
    status: "attention" as const,
    description:
      "Agentic blueprint in review. Human QA flagged missing escalation path.",
    completion: 68,
    owners: ["Design Studio", "Leo (Automation Architect)"],
  },
  {
    id: "03",
    title: "Agent Deployment",
    status: "healthy" as const,
    description:
      "Multi-agent orchestrator live in staging with synthetic data suite.",
    completion: 81,
    owners: ["LaunchPad", "Ivy (AI Ops Lead)"],
  },
  {
    id: "04",
    title: "Optimization & Insights",
    status: "at-risk" as const,
    description:
      "NPS dipped week-over-week. Need uplift experiments before go-live.",
    completion: 36,
    owners: ["Pulse Monitor", "Kai (Client Partner)"],
  },
];

const automations = [
  {
    name: "Precision Lead Scoring",
    client: "Nova BioLabs",
    owner: "Maya Patel",
    status: "active" as const,
    runsThisWeek: 1248,
    avgSavings: "$12.4K",
  },
  {
    name: "Revenue Ops Copilot",
    client: "StratusCloud",
    owner: "Leo Mendes",
    status: "building" as const,
    runsThisWeek: 482,
    avgSavings: "$8.1K",
  },
  {
    name: "Proactive Retention Desk",
    client: "Arclight Energy",
    owner: "Ivy Chen",
    status: "active" as const,
    runsThisWeek: 912,
    avgSavings: "$15.6K",
  },
  {
    name: "Compliance Intelligence Hub",
    client: "Helios Finance",
    owner: "Kai Edwards",
    status: "paused" as const,
    runsThisWeek: 167,
    avgSavings: "$4.9K",
  },
];

const activities = [
  {
    time: "09:46",
    actor: "Compass AI",
    action: "enriched lead pipeline for Nova BioLabs",
    detail: "Identified 43 ICP matches and surfaced 5 red-flag prospects.",
    intent: "success" as const,
  },
  {
    time: "09:18",
    actor: "Maya Patel",
    action: "approved automation update",
    detail: "Version 2.1 of Precision Lead Scoring ready for production sync.",
    intent: "neutral" as const,
  },
  {
    time: "08:52",
    actor: "LaunchPad",
    action: "failed to deploy escalation webhook",
    detail: "Missing auth header for StratusCloud incident path.",
    intent: "warning" as const,
  },
  {
    time: "08:31",
    actor: "Pulse Monitor",
    action: "flagged sentiment variance",
    detail: "Arclight inbound tickets trending negative on incident follow-ups.",
    intent: "warning" as const,
  },
  {
    time: "08:05",
    actor: "Ivy Chen",
    action: "synced KPI baseline",
    detail: "Exported Ops snapshots ahead of client QBR.",
    intent: "neutral" as const,
  },
];

const clientImpact = [
  { client: "Nova BioLabs", workflows: 12, savings: 186, satisfaction: 94 },
  { client: "StratusCloud", workflows: 9, savings: 142, satisfaction: 91 },
  { client: "Arclight Energy", workflows: 7, savings: 118, satisfaction: 88 },
  { client: "Helios Finance", workflows: 6, savings: 97, satisfaction: 86 },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-950 pb-20 text-slate-100">
      <div className="relative isolate overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,_rgba(56,189,248,0.25),_transparent_55%)]" />
        <header className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-6 pb-10 pt-20">
          <div className="flex flex-col gap-3">
            <div className="inline-flex items-center gap-2 self-start rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3 py-1 text-xs font-medium text-cyan-200">
              <span className="h-2 w-2 rounded-full bg-cyan-300" />
              Realtime AI control tower
            </div>
            <h1 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">
              Lumina Automation Agency Dashboard
            </h1>
            <p className="max-w-2xl text-base text-slate-400 sm:text-lg">
              Monitor pipelines, orchestrate multi-agent workflows, and surface ROI
              insights across every client engagement from a single pane of glass.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4 text-sm text-slate-400">
            <div className="flex items-center gap-2 rounded-full border border-slate-800 bg-slate-900/60 px-4 py-2">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              Autopilot mode: 72% of interactions
            </div>
            <div className="flex items-center gap-2 rounded-full border border-slate-800 bg-slate-900/60 px-4 py-2">
              <span className="h-2 w-2 rounded-full bg-cyan-400" />
              Real-time compliance guardrails active
            </div>
            <div className="ml-auto flex flex-wrap items-center gap-3 text-xs">
              <button className="rounded-full border border-slate-800 bg-slate-900/80 px-4 py-2 font-medium text-white transition hover:border-cyan-500/50 hover:text-cyan-100">
                Share client link
              </button>
              <button className="rounded-full bg-gradient-to-r from-cyan-500 to-indigo-500 px-4 py-2 font-medium text-white shadow-lg shadow-cyan-500/20 transition hover:from-cyan-400 hover:to-indigo-400">
                Launch new workflow
              </button>
            </div>
          </div>
        </header>
      </div>

      <main className="mx-auto mt-4 w-full max-w-6xl px-6">
        <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {metricCards.map((metric) => (
            <MetricCard key={metric.label} {...metric} />
          ))}
        </section>

        <section className="mt-8 grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
          <AutomationPipeline stages={pipelineStages} />
          <ActivityTimeline items={activities} />
        </section>

        <section className="mt-8 grid gap-6 lg:grid-cols-[1.3fr_0.7fr]">
          <AutomationTable automations={automations} />
          <ClientImpact impact={clientImpact} />
        </section>
      </main>
    </div>
  );
}
