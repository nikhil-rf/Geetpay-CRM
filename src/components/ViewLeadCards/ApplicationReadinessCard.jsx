// components/ViewLeadCards/ApplicationReadinessCard.jsx
import { CheckCircle2, Circle } from "lucide-react";

/**
 * Application Readiness card — shows overall completion percentage
 * and a checklist of the underlying items.
 *
 * Props:
 *  - readiness: { items: [{ label, status: "complete" | "pending" }] }
 */
export default function ApplicationReadinessCard({ readiness }) {
  if (!readiness) return null;

  const items = readiness.items || [];
  const completedCount = items.filter((i) => i.status === "complete").length;
  const percent = items.length > 0 ? Math.round((completedCount / items.length) * 100) : 0;

  return (
    <section className="rounded-xl border border-slate-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 p-4">
      <div className="mb-1 flex items-center justify-between">
        <h2 className="text-sm font-semibold text-slate-900 dark:text-zinc-100">Application Readiness</h2>
        <span className="text-xs font-medium text-slate-500 dark:text-zinc-400">{percent}%</span>
      </div>
      <p className="mb-2 text-[11px] text-slate-400 dark:text-zinc-500">
        Profile completeness, not a handoff blocker
      </p>

      <div className="mb-4 h-1.5 w-full rounded-full bg-slate-100 dark:bg-zinc-800">
        <div className="h-1.5 rounded-full bg-blue-500" style={{ width: `${percent}%` }} />
      </div>

      <ul className="space-y-2.5">
        {items.map((item) => (
          <li key={item.label} className="flex items-center justify-between text-sm">
            <span className="text-slate-700 dark:text-zinc-300">{item.label}</span>
            {item.status === "complete" ? (
              <CheckCircle2 size={16} className="text-emerald-500" />
            ) : (
              <Circle size={16} className="text-slate-300" />
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}
