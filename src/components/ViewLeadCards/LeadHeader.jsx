// components/ViewLeadCards/LeadHeader.jsx
import { ChevronLeft, Phone, MessageCircle, FileText, Plus } from "lucide-react";

/**
 * Top bar: back button, lead name/id, status badge and the primary
 * quick-action buttons (Call, WhatsApp, Request Docs, Add Note).
 *
 * Props:
 *  - lead: { id, name, loanType, status }
 *  - onCallCustomer, onWhatsApp, onRequestDocs, onAddNote: optional handlers
 */
export default function LeadHeader({
  lead,
  onCallCustomer,
  onWhatsApp,
  onRequestDocs,
  onAddNote,
}) {
  if (!lead) return null;

  const { id, name, loanType, status } = lead;

  return (
    <header className="flex flex-wrap items-center justify-between gap-3 bg-white dark:bg-zinc-800 px-4 py-3 border-b border-slate-200 dark:border-zinc-700">
      <div className="flex items-center gap-3 min-w-0">
        <button
          type="button"
          aria-label="Go back"
          className="shrink-0 rounded-full p-1.5 hover:bg-slate-100 dark:bg-zinc-800 text-slate-600 dark:text-zinc-400"
        >
          <ChevronLeft size={20} />
        </button>
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <h1 className="text-base font-semibold text-slate-900 dark:text-zinc-100 truncate">{name}</h1>
            <span className="inline-flex items-center rounded-full bg-blue-50 px-2 py-0.5 text-xs font-medium text-blue-600">
              {formatStatus(status)}
            </span>
          </div>
          <p className="text-xs text-slate-500 dark:text-zinc-400 truncate">
            {id} &middot; {loanType}
          </p>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <ActionButton
          icon={<Phone size={14} />}
          label="Call Customer"
          onClick={onCallCustomer}
          primary
        />
        <ActionButton icon={<MessageCircle size={14} />} label="WhatsApp" onClick={onWhatsApp} />
        <ActionButton icon={<FileText size={14} />} label="Request Docs" onClick={onRequestDocs} />
        <ActionButton icon={<Plus size={14} />} label="Add Note" onClick={onAddNote} />
      </div>
    </header>
  );
}

function ActionButton({ icon, label, onClick, primary }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={
        primary
          ? "inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-blue-700"
          : "inline-flex items-center gap-1.5 rounded-lg border border-slate-200 dark:border-zinc-700 px-3 py-1.5 text-xs font-medium text-slate-700 dark:text-zinc-300 hover:bg-slate-50 dark:bg-zinc-800/50"
      }
    >
      {icon}
      {label}
    </button>
  );
}

function formatStatus(status) {
  if (!status) return "";
  return status.replace(/_/g, " ");
}
