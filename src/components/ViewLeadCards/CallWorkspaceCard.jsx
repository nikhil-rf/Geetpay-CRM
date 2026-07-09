// components/ViewLeadCards/CallWorkspaceCard.jsx
import { useState } from "react";
import { Phone } from "lucide-react";

/**
 * Call Workspace card — lets the agent log the outcome of a call.
 *
 * Props:
 *  - callWorkspace: {
 *      dispositionOptions, disposition,
 *      subDispositionOptions, subDisposition,
 *      nextFollowUp, notes,
 *    }
 *  - onSave(payload): called with the full form payload on Save
 *  - saving: boolean, disables the Save button while a request is in-flight
 */
export default function CallWorkspaceCard({ callWorkspace, onSave, saving }) {
  const [disposition, setDisposition] = useState(callWorkspace?.disposition || "");
  const [subDisposition, setSubDisposition] = useState(callWorkspace?.subDisposition || "");
  const [nextFollowUp, setNextFollowUp] = useState(callWorkspace?.nextFollowUp || "");
  const [notes, setNotes] = useState(callWorkspace?.notes || "");

  if (!callWorkspace) return null;

  const isValid = Boolean(disposition); // guard: disposition is mandatory

  const handleSave = () => {
    if (!isValid) return;
    onSave?.({ disposition, subDisposition, nextFollowUp, notes: notes.trim() });
  };

  return (
    <section className="rounded-xl border border-slate-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 p-4">
      <h2 className="mb-3 inline-flex items-center gap-1.5 text-sm font-semibold text-slate-900 dark:text-zinc-100">
        <Phone size={14} className="text-blue-600" /> Call Workspace
      </h2>

      <div className="space-y-3">
        <Field label="Disposition">
          <select
            value={disposition}
            onChange={(e) => setDisposition(e.target.value)}
            className="w-full rounded-lg border border-slate-200 dark:border-zinc-700 px-2.5 py-1.5 text-sm focus:border-blue-400 focus:outline-none"
          >
            <option value="" disabled>
              Select disposition
            </option>
            {(callWorkspace.dispositionOptions || []).map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </Field>

        <Field label="Sub-disposition">
          <select
            value={subDisposition}
            onChange={(e) => setSubDisposition(e.target.value)}
            className="w-full rounded-lg border border-slate-200 dark:border-zinc-700 px-2.5 py-1.5 text-sm focus:border-blue-400 focus:outline-none"
          >
            <option value="" disabled>
              Select sub-disposition
            </option>
            {(callWorkspace.subDispositionOptions || []).map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </Field>

        <Field label="Next Follow-up">
          <input
            type="datetime-local"
            value={nextFollowUp}
            onChange={(e) => setNextFollowUp(e.target.value)}
            className="w-full rounded-lg border border-slate-200 dark:border-zinc-700 px-2.5 py-1.5 text-sm focus:border-blue-400 focus:outline-none"
          />
        </Field>

        <Field label="Call Notes">
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Enter brief summary of conversation..."
            rows={3}
            maxLength={500}
            className="w-full rounded-lg border border-slate-200 dark:border-zinc-700 px-2.5 py-1.5 text-sm placeholder:text-slate-400 dark:text-zinc-500 focus:border-blue-400 focus:outline-none"
          />
        </Field>
      </div>

      <button
        type="button"
        onClick={handleSave}
        disabled={!isValid || saving}
        className="mt-4 w-full rounded-lg bg-slate-900 py-2 text-sm font-medium text-white hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {saving ? "Saving..." : "Save Call Update"}
      </button>
    </section>
  );
}

function Field({ label, children }) {
  return (
    <label className="block">
      <span className="mb-1 block text-[11px] text-slate-400 dark:text-zinc-500">{label}</span>
      {children}
    </label>
  );
}
