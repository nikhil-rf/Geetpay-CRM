// components/ViewLeadCards/LeadProgressStepper.jsx
import { Check } from "lucide-react";

/**
 * Horizontal progress stepper (Lead Created -> ... -> Approved).
 * Props:
 *  - steps: [{ label, status: "completed" | "active" | "pending" }]
 */
export default function LeadProgressStepper({ steps = [] }) {
  if (!steps.length) return null;

  return (
    <section className="rounded-xl border border-slate-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 p-4">
      <div className="flex items-center">
        {steps.map((step, idx) => (
          <div key={step.label} className="flex flex-1 items-center last:flex-none">
            <StepNode step={step} />
            {idx < steps.length - 1 && (
              <div
                className={`mx-1 h-0.5 flex-1 ${
                  step.status === "completed" ? "bg-blue-500" : "bg-slate-200"
                }`}
              />
            )}
          </div>
        ))}
      </div>
      <div className="mt-2 grid" style={{ gridTemplateColumns: `repeat(${steps.length}, minmax(0,1fr))` }}>
        {steps.map((step) => (
          <p
            key={step.label}
            className={`text-center text-[11px] leading-tight ${
              step.status === "pending" ? "text-slate-400 dark:text-zinc-500" : "text-slate-700 dark:text-zinc-300"
            }`}
          >
            {step.label}
          </p>
        ))}
      </div>
    </section>
  );
}

function StepNode({ step }) {
  if (step.status === "completed") {
    return (
      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-blue-500 text-white">
        <Check size={14} />
      </span>
    );
  }
  if (step.status === "active") {
    return (
      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 border-blue-500 bg-white dark:bg-zinc-800">
        <span className="h-2 w-2 rounded-full bg-blue-500" />
      </span>
    );
  }
  return (
    <span className="h-6 w-6 shrink-0 rounded-full border-2 border-slate-200 dark:border-zinc-700 bg-white dark:bg-zinc-800" />
  );
}
