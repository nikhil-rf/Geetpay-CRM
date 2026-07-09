// components/ViewLeadCards/LeadStatusCard.jsx
import { useState } from "react";
import { Clock } from "lucide-react";

const STATUS_OPTIONS = ["New", "Contacted", "Docs Pending", "Qualified", "Dropped"];
const PRIORITY_OPTIONS = ["Low", "Medium", "High"];
const ASSIGNEE_OPTIONS = ["Unassigned", "Riya Sharma", "Karan Mehta", "Aditi Rao"];

/**
 * Lead Status card: SLA countdown, queue position, risk level and the
 * editable status / priority / assignee fields, plus the Reject Loan action.
 *
 * Props:
 *  - info: { dueIn, queuePosition, riskLevel, status, priority, assignedTo }
 *  - onChange(field, value): called when an editable field changes
 *  - onRejectLead(reason): called when the agent confirms rejection
 */
export default function LeadStatusCard({ info, onChange, onRejectLead }) {
  const [reason, setReason] = useState("");
  const [showReasonBox, setShowReasonBox] = useState(false);

  if (!info) return null;

  const handleReject = () => {
    if (!showReasonBox) {
      setShowReasonBox(true);
      return;
    }
    if (!reason.trim()) return; // guard: reason is mandatory
    onRejectLead?.(reason.trim());
    setShowReasonBox(false);
    setReason("");
  };

  return (
    <section className="rounded-xl border border-slate-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 p-4">
      <h2 className="mb-3 text-sm font-semibold text-slate-900 dark:text-zinc-100">Lead Status</h2>

      <div className="mb-4 grid grid-cols-2 gap-3">
        <InfoTile label="DUE IN" value={info.dueIn} icon={<Clock size={12} />} tone="amber" />
        <InfoTile label="QUEUE POSITION" value={info.queuePosition} />
        <InfoTile label="RISK LEVEL" value={info.riskLevel} tone="emerald" spanFull />
      </div>

      <div className="space-y-3">
        <SelectField
          label="Status"
          value={info.status}
          options={STATUS_OPTIONS}
          onChange={(v) => onChange?.("status", v)}
        />
        <SelectField
          label="Priority"
          value={info.priority}
          options={PRIORITY_OPTIONS}
          onChange={(v) => onChange?.("priority", v)}
        />
        <SelectField
          label="Assigned To"
          value={info.assignedTo}
          options={ASSIGNEE_OPTIONS}
          onChange={(v) => onChange?.("assignedTo", v)}
        />
      </div>

      {showReasonBox && (
        <div className="mt-3">
          <textarea
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            placeholder="Reason is required. Customer rejection WhatsApp will send automatically."
            rows={2}
            className="w-full rounded-lg border border-slate-200 dark:border-zinc-700 p-2 text-xs text-slate-700 dark:text-zinc-300 placeholder:text-slate-400 dark:text-zinc-500 focus:border-red-400 focus:outline-none"
          />
        </div>
      )}

      <button
        type="button"
        onClick={handleReject}
        disabled={showReasonBox && !reason.trim()}
        className="mt-3 w-full rounded-lg border border-red-200 py-2 text-xs font-medium text-red-600 hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {showReasonBox ? "Confirm Rejection" : "Reject Loan"}
      </button>
      {!showReasonBox && (
        <p className="mt-1 text-center text-[11px] text-slate-400 dark:text-zinc-500">
          Reason is required. Customer rejection WhatsApp will send automatically.
        </p>
      )}
    </section>
  );
}

function InfoTile({ label, value, icon, tone, spanFull }) {
  const toneClass =
    tone === "amber" ? "text-amber-600" : tone === "emerald" ? "text-emerald-600" : "text-slate-800 dark:text-zinc-200";
  return (
    <div className={spanFull ? "col-span-2" : ""}>
      <p className="text-[11px] text-slate-400 dark:text-zinc-500">{label}</p>
      <p className={`mt-0.5 inline-flex items-center gap-1 text-sm font-medium ${toneClass}`}>
        {icon}
        {value || "—"}
      </p>
    </div>
  );
}

function SelectField({ label, value, options, onChange }) {
  return (
    <label className="block">
      <span className="mb-1 block text-[11px] text-slate-400 dark:text-zinc-500">{label}</span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-lg border border-slate-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 px-2.5 py-1.5 text-sm text-slate-800 dark:text-zinc-200 focus:border-blue-400 focus:outline-none"
      >
        {options.map((opt) => (
          <option key={opt} value={opt}>
            {opt}
          </option>
        ))}
      </select>
    </label>
  );
}
