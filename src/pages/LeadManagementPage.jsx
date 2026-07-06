import React, { useMemo } from "react";
import { Phone } from "lucide-react";

import crmData from "../data/leads.json";
import {
  getActiveUser,
  getDashboardSummary,
  getProductivityPulse,
  getRequiresAttention,
  getProductivityToday,
  getLeads,
} from "../utils/leadStats.js";

import ProductivityCard from "../components/DashboardCards/ProductivityCard.jsx";
import AttentionCard from "../components/DashboardCards/AttentionCard.jsx";
import ProductivityToday from "../components/DashboardCards/ProductivityToday.jsx";
import LeadTable from "../components/LeadTable/LeadTable.jsx";

// ---------------------------------------------------------------------------
// Summary card helpers
// ---------------------------------------------------------------------------

/** Maps JSON keys to human-readable labels. Values come entirely from JSON. */
const SUMMARY_LABELS = {
  todaysQueue: "Today's Queue",
  todaysCalls: "Today's Calls",
  pendingDocuments: "Pending Documents",
  completedToday: "Completed Today",
};

function SummaryCard({ metricKey, value }) {
  return (
    <div className="flex flex-1 flex-col gap-1 rounded-xl border border-zinc-200 bg-white p-5 shadow-sm min-w-[140px] dark:border-zinc-700 dark:bg-zinc-800">
      <span className="text-[11px] font-semibold uppercase tracking-wide text-zinc-400 dark:text-zinc-500">
        {SUMMARY_LABELS[metricKey]}
      </span>
      <span className="text-[28px] font-bold leading-none text-zinc-800 dark:text-zinc-100">
        {value}
      </span>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Greeting
// ---------------------------------------------------------------------------

function getGreeting() {
  const h = new Date().getHours();
  if (h < 12) return "Good Morning";
  if (h < 17) return "Good Afternoon";
  return "Good Evening";
}

// ---------------------------------------------------------------------------
// Page
// ---------------------------------------------------------------------------

export default function LeadManagementPage() {
  // Derive everything from the JSON â€“ memoised so it only runs once
  const user = useMemo(() => getActiveUser(crmData), []);
  const summary = useMemo(() => getDashboardSummary(user), [user]);
  const pulse = useMemo(() => getProductivityPulse(user), [user]);
  const attention = useMemo(() => getRequiresAttention(user), [user]);
  const today = useMemo(() => getProductivityToday(user), [user]);
  const leads = useMemo(() => getLeads(user), [user]);

  const greeting = getGreeting();
  // Derive attention count directly from JSON data
  const attentionLeadCount = attention.slaBreached + attention.missingDocuments;

  // Derive last-updated time from the JSON's generatedAt field
  const lastUpdated = useMemo(() => {
    const iso = crmData?.crmDashboard?.generatedAt;
    if (!iso) return null;
    try {
      return new Intl.DateTimeFormat("en-IN", {
        hour: "numeric",
        minute: "2-digit",
        hour12: true,
      }).format(new Date(iso));
    } catch {
      return null;
    }
  }, []);

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-900">
      <div className="mx-auto max-w-screen-2xl px-4 py-5 sm:px-6 lg:px-8">

        {/* â”€â”€ Page header â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */}
        <div className="mb-5 flex flex-wrap items-start justify-between gap-3">
          <div>
            <div className="flex items-center gap-1">
              <span className="text-[11px] font-medium text-blue-600">â–ª</span>
              <span className="text-[12px] font-semibold text-zinc-500 dark:text-zinc-400">
                Lead Management
              </span>
              {lastUpdated && (
                <span className="ml-auto hidden text-[11px] text-zinc-400 dark:text-zinc-500 sm:block">
                  Auto-refresh: 60s Â· Last updated {lastUpdated}
                </span>
              )}
            </div>
            <h1 className="mt-1 text-[22px] font-bold text-zinc-800 dark:text-zinc-100">
              {greeting} Tellecaller
            </h1>
            <p className="mt-0.5 text-[13px] text-zinc-500 dark:text-zinc-400">
              You have{" "}
              <span className="font-semibold text-blue-500">
                {attentionLeadCount} leads
              </span>{" "}
              requiring attention today
            </p>
          </div>

          {/* CTA buttons */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-4 py-2 text-[13px] font-medium text-zinc-600 shadow-sm hover:bg-zinc-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-zinc-300 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-700"
            >
              Resume Previous Queue
            </button>
            <button
              type="button"
              className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-4 py-2 text-[13px] font-semibold text-white shadow-sm hover:bg-blue-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
            >
              <Phone size={14} />
              Start Calling
            </button>
          </div>
        </div>

        {/* â”€â”€ Summary cards row â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */}
        <div className="mb-6 flex flex-wrap gap-3">
          {Object.entries(summary).map(([key, value]) => (
            <SummaryCard key={key} metricKey={key} value={value} />
          ))}
        </div>

        {/* â”€â”€ Productivity / Attention / Today cards â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */}
        <div className="mb-6 grid grid-cols-1 gap-4 md:grid-cols-3">
          <ProductivityCard pulse={pulse} />
          <AttentionCard attention={attention} />
          <ProductivityToday today={today} />
        </div>

        {/* â”€â”€ Leads section â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */}
        <LeadTable leads={leads} />
      </div>
    </div>
  );
}
