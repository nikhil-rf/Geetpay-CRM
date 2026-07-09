// components/ViewLeadCards/CustomerDetailsCard.jsx
import { Pencil } from "lucide-react";

/**
 * Customer Details card.
 * Props:
 *  - details: {
 *      dob, employmentType, employerName,
 *      currentAddress, panNumber, bankName,
 *    }
 *  - onEdit: optional handler for the Edit button
 */
export default function CustomerDetailsCard({ details, onEdit }) {
  if (!details) return null;

  const rows = [
    ["Date of Birth", details.dob],
    ["Employment Type", details.employmentType],
    ["Employer Name", details.employerName],
    ["Current Address", details.currentAddress],
    ["PAN Number", details.panNumber],
    ["Bank Name", details.bankName],
  ];

  return (
    <section className="rounded-xl border border-slate-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 p-4">
      <div className="mb-3 flex items-center justify-between">
        <h2 className="text-sm font-semibold text-slate-900 dark:text-zinc-100">Customer Details</h2>
        <button
          type="button"
          onClick={onEdit}
          className="inline-flex items-center gap-1 text-xs font-medium text-blue-600 hover:underline"
        >
          <Pencil size={12} /> Edit
        </button>
      </div>
      <dl className="grid grid-cols-1 gap-x-6 gap-y-3 sm:grid-cols-2">
        {rows.map(([label, value]) => (
          <div key={label}>
            <dt className="text-[11px] uppercase tracking-wide text-slate-400 dark:text-zinc-500">{label}</dt>
            <dd className="mt-0.5 text-sm text-slate-800 dark:text-zinc-200">{value || "—"}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
