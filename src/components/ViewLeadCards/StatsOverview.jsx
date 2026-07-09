// components/ViewLeadCards/StatsOverview.jsx
import { CheckCircle2 } from "lucide-react";

/**
 * Row of quick-glance stat tiles.
 * Props:
 *  - stats: {
 *      monthlyIncome, monthlyIncomeValidated,
 *      docsUploaded, docsTotal,
 *      creditScore, creditScoreRating,
 *      leadSource, leadCreatedDate,
 *    }
 */
export default function StatsOverview({ stats }) {
  if (!stats) return null;

  const {
    monthlyIncome,
    monthlyIncomeValidated,
    docsUploaded = 0,
    docsTotal = 0,
    creditScore,
    creditScoreRating,
    leadSource,
    leadCreatedDate,
  } = stats;

  const docsPercent = docsTotal > 0 ? Math.round((docsUploaded / docsTotal) * 100) : 0;

  return (
    <section className="grid grid-cols-2 gap-3 sm:grid-cols-4">
      <StatTile label="MONTHLY INCOME" value={`₹${(monthlyIncome ?? 0).toLocaleString("en-IN")}`}>
        {monthlyIncomeValidated && (
          <span className="inline-flex items-center gap-1 text-[11px] font-medium text-emerald-600">
            <CheckCircle2 size={12} /> Validated
          </span>
        )}
      </StatTile>

      <StatTile label="DOCS UPLOADED" value={`${docsUploaded}/${docsTotal}`}>
        <div className="mt-1 h-1.5 w-full rounded-full bg-slate-100 dark:bg-zinc-800">
          <div
            className="h-1.5 rounded-full bg-amber-400"
            style={{ width: `${docsPercent}%` }}
          />
        </div>
      </StatTile>

      <StatTile label="CREDIT SCORE" value={creditScore ?? "—"}>
        {creditScoreRating && (
          <span className="text-[11px] font-medium text-emerald-600">{creditScoreRating}</span>
        )}
      </StatTile>

      <StatTile label="LEAD SOURCE" value={leadSource ?? "—"}>
        {leadCreatedDate && <span className="text-[11px] text-slate-400 dark:text-zinc-500">{leadCreatedDate}</span>}
      </StatTile>
    </section>
  );
}

function StatTile({ label, value, children }) {
  return (
    <div className="rounded-xl border border-slate-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 p-3">
      <p className="text-[11px] font-medium text-slate-400 dark:text-zinc-500">{label}</p>
      <p className="mt-0.5 text-base font-semibold text-slate-900 dark:text-zinc-100">{value}</p>
      {children}
    </div>
  );
}
