// components/ViewLeadCards/ReadyForCreditCard.jsx
import { ShieldCheck } from "lucide-react";

/**
 * "Ready for Credit?" card — final gate before sending the lead to
 * the credit review team. Disabled until all mandatory checks pass.
 *
 * Props:
 *  - readyForCredit: { message, enabled }
 *  - onSendToCreditReview: called when the agent confirms handoff
 */
export default function ReadyForCreditCard({ readyForCredit, onSendToCreditReview }) {
  if (!readyForCredit) return null;

  return (
    <section className="rounded-xl border border-slate-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 p-4">
      <h2 className="mb-2 inline-flex items-center gap-1.5 text-sm font-semibold text-slate-900 dark:text-zinc-100">
        <ShieldCheck size={14} className="text-slate-500 dark:text-zinc-400" /> Ready for Credit?
      </h2>
      <p className="mb-3 text-xs text-slate-500 dark:text-zinc-400">{readyForCredit.message}</p>
      <button
        type="button"
        onClick={onSendToCreditReview}
        disabled={!readyForCredit.enabled}
        className="w-full rounded-lg bg-slate-200 py-2 text-sm font-medium text-slate-500 dark:text-zinc-400 disabled:cursor-not-allowed enabled:bg-blue-600 enabled:text-white enabled:hover:bg-blue-700"
      >
        Send to Credit Review
      </button>
    </section>
  );
}
