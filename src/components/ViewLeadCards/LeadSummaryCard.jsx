// components/ViewLeadCards/LeadSummaryCard.jsx
import { Phone, Mail, Sparkles, Copy } from "lucide-react";

/**
 * Left panel: avatar initials, requested amount, phone & email.
 * Props:
 *  - lead: { name, requestedAmount, phone, email }
 */
export function LeadSummaryCard({ lead }) {
  if (!lead) return null;
  const { name, requestedAmount, phone, email } = lead;
  const initials = getInitials(name);

  return (
    <section className="flex items-center gap-4 rounded-xl border border-slate-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 p-4">
      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-blue-100 text-sm font-semibold text-blue-700">
        {initials}
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-xs text-slate-500 dark:text-zinc-400">Requested Amount</p>
        <p className="text-lg font-semibold text-slate-900 dark:text-zinc-100">
          {formatCurrency(requestedAmount)}
        </p>
      </div>
      <div className="hidden sm:flex flex-col gap-1 text-xs text-slate-600 dark:text-zinc-400">
        <span className="inline-flex items-center gap-1.5">
          <Phone size={12} /> {phone || "—"}
        </span>
        <span className="inline-flex items-center gap-1.5">
          <Mail size={12} /> {email || "—"}
        </span>
      </div>
    </section>
  );
}

/**
 * Right panel: "Next Best Action" — highlights the single most
 * important thing the agent should do right now.
 * Props:
 *  - action: { title, description }
 *  - onToggleWhatsApp, onCopyLink: optional handlers
 */
export function NextBestActionCard({ action, onToggleWhatsApp, onCopyLink }) {
  if (!action) return null;

  return (
    <section className="rounded-xl border border-amber-200 dark:border-amber-900/50 bg-amber-50 dark:bg-amber-900/20 p-4">
      <p className="mb-1 inline-flex items-center gap-1.5 text-xs font-semibold text-amber-700 dark:text-amber-500">
        <Sparkles size={13} /> NEXT BEST ACTION
      </p>
      <h3 className="text-sm font-semibold text-slate-900 dark:text-zinc-100">{action.title}</h3>
      <p className="mt-0.5 text-xs text-slate-600 dark:text-zinc-400">{action.description}</p>
      <div className="mt-3 flex gap-2">
        <button
          type="button"
          onClick={onToggleWhatsApp}
          className="rounded-lg bg-blue-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-blue-700"
        >
          Trigger WhatsApp
        </button>
        <button
          type="button"
          onClick={onCopyLink}
          className="inline-flex items-center gap-1 rounded-lg border border-slate-300 dark:border-zinc-600 bg-white dark:bg-zinc-800 px-3 py-1.5 text-xs font-medium text-slate-700 dark:text-zinc-300 hover:bg-slate-50 dark:bg-zinc-800/50"
        >
          <Copy size={12} /> Copy Link
        </button>
      </div>
    </section>
  );
}

function getInitials(name = "") {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((n) => n[0]?.toUpperCase())
    .join("");
}

function formatCurrency(amount) {
  if (typeof amount !== "number") return "—";
  return `₹${amount.toLocaleString("en-IN")}`;
}
