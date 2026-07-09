import React, { useMemo } from "react";
import { RefreshCw } from "lucide-react";

import crmData from "../data/leads.json";
import {
  getActiveUser,
  getDashboardSummary,
  getProductivityPulse,
  getRequiresAttention,
  getProductivityToday,
  getLeads,
} from "../utils/leadStats.js";

// import ProductivityCard from "../components/DashboardCards/ProductivityCard.jsx";
import AttentionCard from "../components/DashboardCards/AttentionCard.jsx";
import ProductivityToday from "../components/DashboardCards/ProductivityToday.jsx";
import LeadTable from "../components/LeadTable/LeadTable.jsx";
import PriorityCallQueue from "../components/DashboardCards/PriorityQueueCard.jsx";


// Summary card helpers


/** Maps JSON keys to human-readable labels. Values come entirely from JSON. */
const SUMMARY_LABELS = {
  todaysQueue: "Total Leads",
  todaysCalls: "In Progress",
  pendingDocuments: "Pending Leads",
  completedToday: "Completed Leads",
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
  const attention = useMemo(() => getRequiresAttention(user), [user]);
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


        <div className="mb-5 rounded-xl border border-zinc-200 bg-white p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-800">
          {/* Top Row */}
          <div className="flex items-center justify-between border-b border-zinc-200 pb-3 dark:border-zinc-800">
            <span className="text-[12px] font-bold text-zinc-500 dark:text-zinc-400">
              Lead Management
            </span>

            {lastUpdated && (
              <span className="text-[11px] text-zinc-400 dark:text-zinc-500">
                Auto-refresh: 60s • Last updated {lastUpdated}
              </span>
            )}
          </div>

          {/* Bottom Row */}
          <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
            {/* Greeting */}
            <div>
              <h1 className="text-[22px] font-bold text-zinc-800 dark:text-zinc-100">
                {greeting} Telecaller
              </h1>

              <p className="mt-1 text-[13px] text-zinc-500 dark:text-zinc-400">
                You have{" "}
                <span className="font-semibold text-blue-500">
                  {attentionLeadCount} leads
                </span>{" "}
                requiring attention today.
              </p>
            </div>

            {/* Refresh Button */}
            <button
              type="button"
              className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-[13px] font-semibold text-white shadow-sm transition-colors hover:bg-blue-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
            >
              <RefreshCw size={14} />
              Refresh
            </button>
          </div>
        </div>

        {/*Summary cards row*/}
        <div className="mb-6 flex flex-wrap gap-3">
          {Object.entries(summary).map(([key, value]) => (
            <SummaryCard key={key} metricKey={key} value={value} />
          ))}
        </div>

        {/*  Productivity / Attention / Today cards */}
        <div className="mb-6 grid grid-cols-1 gap-4 md:grid-cols-3">
          <AttentionCard attention={attention} />
          <div className="md:col-span-2">
            <PriorityCallQueue />
          </div>
        </div>

        {/* Leads section  */}
        <LeadTable leads={leads} />
      </div>
    </div>
  );
}
