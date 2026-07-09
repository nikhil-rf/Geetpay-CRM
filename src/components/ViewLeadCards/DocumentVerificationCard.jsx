// components/ViewLeadCards/DocumentVerificationCard.jsx
import { AlertTriangle } from "lucide-react";

/**
 * Document Verification card — list of checks with per-row
 * Verify / Reject / Pending state.
 *
 * Props:
 *  - documents: [{ id, name, status: "verified" | "rejected" | "pending", actionRequired }]
 *  - onUpdateStatus(documentId, status): called when agent clicks Verify/Reject
 */
export default function DocumentVerificationCard({ documents = [], onUpdateStatus }) {
  const actionRequiredCount = documents.filter((d) => d.actionRequired).length;

  return (
    <section className="rounded-xl border border-slate-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 p-4">
      <div className="mb-3 flex items-center justify-between">
        <h2 className="text-sm font-semibold text-slate-900 dark:text-zinc-100">Document Verification</h2>
        {actionRequiredCount > 0 && (
          <span className="inline-flex items-center gap-1 text-xs font-medium text-amber-600">
            <AlertTriangle size={12} /> Action Required
          </span>
        )}
      </div>

      <ul className="divide-y divide-slate-100">
        {documents.map((doc) => (
          <li key={doc.id} className="flex items-center justify-between gap-3 py-2.5">
            <div className="flex items-center gap-2 min-w-0">
              <StatusDot status={doc.status} />
              <div className="min-w-0">
                <p className="truncate text-sm text-slate-800 dark:text-zinc-200">{doc.name}</p>
                {doc.status === "pending" && (
                  <p className="text-[11px] text-slate-400 dark:text-zinc-500">
                    Required for verification, but not available yet
                  </p>
                )}
              </div>
            </div>
            <div className="flex shrink-0 items-center gap-1.5">
              <VerifyRejectButtons
                current={doc.status}
                onVerify={() => onUpdateStatus?.(doc.id, "verified")}
                onReject={() => onUpdateStatus?.(doc.id, "rejected")}
              />
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

function StatusDot({ status }) {
  const color =
    status === "verified" ? "bg-emerald-500" : status === "rejected" ? "bg-red-500" : "bg-amber-400";
  return <span className={`h-2 w-2 shrink-0 rounded-full ${color}`} />;
}

function VerifyRejectButtons({ current, onVerify, onReject }) {
  return (
    <>
      <button
        type="button"
        onClick={onVerify}
        className={`rounded-md px-2 py-1 text-xs font-medium ${
          current === "verified"
            ? "bg-emerald-100 text-emerald-700"
            : "text-slate-500 dark:text-zinc-400 hover:bg-slate-100 dark:bg-zinc-800"
        }`}
      >
        Verify
      </button>
      <button
        type="button"
        onClick={onReject}
        className={`rounded-md px-2 py-1 text-xs font-medium ${
          current === "rejected" ? "bg-red-100 text-red-700" : "text-slate-500 dark:text-zinc-400 hover:bg-slate-100 dark:bg-zinc-800"
        }`}
      >
        Reject
      </button>
      <span
        className={`rounded-md px-2 py-1 text-xs font-medium ${
          current === "pending" ? "bg-amber-50 dark:bg-amber-900/20 text-amber-600" : "text-slate-300"
        }`}
      >
        Pending
      </span>
    </>
  );
}
