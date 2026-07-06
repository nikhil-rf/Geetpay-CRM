/**
 * leadStats.js
 * Pure utility functions that derive all dashboard metrics from leads.json.
 * These functions are React-free and fully unit-testable.
 */

// ---------------------------------------------------------------------------
// User helpers
// ---------------------------------------------------------------------------

/**
 * Returns the first user with a populated dashboardSummary.
 * @param {Object} data - Root crmDashboard object
 * @returns {Object|null}
 */
export function getActiveUser(data) {
  if (!data?.crmDashboard?.users) return null;
  return (
    data.crmDashboard.users.find(
      (u) => u.dashboardSummary && Object.keys(u.dashboardSummary).length > 0
    ) ?? null
  );
}

// ---------------------------------------------------------------------------
// Dashboard summary cards
// ---------------------------------------------------------------------------

/**
 * @param {Object} user
 * @returns {{ todaysQueue: number, todaysCalls: number, pendingDocuments: number, completedToday: number }}
 */
export function getDashboardSummary(user) {
  const s = user?.dashboardSummary ?? {};
  return {
    todaysQueue: s.todaysQueue ?? 0,
    todaysCalls: s.todaysCalls ?? 0,
    pendingDocuments: s.pendingDocuments ?? 0,
    completedToday: s.completedToday ?? 0,
  };
}

// ---------------------------------------------------------------------------
// Productivity Pulse
// ---------------------------------------------------------------------------

/**
 * @param {Object} user
 * @returns {{ callsMade: number, connected: number, connectedPercentage: number, averageCallTime: string, conversions: number, conversionPercentage: number }}
 */
export function getProductivityPulse(user) {
  const p = user?.productivityPulse ?? {};
  return {
    callsMade: p.callsMade ?? 0,
    connected: p.connected ?? 0,
    connectedPercentage: p.connectedPercentage ?? 0,
    averageCallTime: p.averageCallTime ?? "0m 0s",
    conversions: p.conversions ?? 0,
    conversionPercentage: p.conversionPercentage ?? 0,
  };
}

// ---------------------------------------------------------------------------
// Requires Immediate Attention
// ---------------------------------------------------------------------------

/**
 * @param {Object} user
 * @returns {{ slaBreached: number, missingDocuments: number, followUpsDue: number, assignedToday: number }}
 */
export function getRequiresAttention(user) {
  const r = user?.requiresImmediateAttention ?? {};
  return {
    slaBreached: r.slaBreached ?? 0,
    missingDocuments: r.missingDocuments ?? 0,
    followUpsDue: r.followUpsDue ?? 0,
    assignedToday: r.assignedToday ?? 0,
  };
}

// ---------------------------------------------------------------------------
// Productivity Today
// ---------------------------------------------------------------------------

/**
 * @param {Object} user
 * @returns {{ callsMade: number, connected: number, averageCallTime: string, conversions: number, followUpsScheduled: number }}
 */
export function getProductivityToday(user) {
  const p = user?.productivityToday ?? {};
  return {
    callsMade: p.callsMade ?? 0,
    connected: p.connected ?? 0,
    averageCallTime: p.averageCallTime ?? "00:00",
    conversions: p.conversions ?? 0,
    followUpsScheduled: p.followUpsScheduled ?? 0,
  };
}

// ---------------------------------------------------------------------------
// Leads list
// ---------------------------------------------------------------------------

/**
 * Returns the raw leads array for a user, defaulting to [].
 * @param {Object} user
 * @returns {Array}
 */
export function getLeads(user) {
  return Array.isArray(user?.leads) ? user.leads : [];
}

// ---------------------------------------------------------------------------
// Filter chip counts
// ---------------------------------------------------------------------------

/**
 * Derives the count for each filter chip from the actual leads array.
 *
 * Chip categories:
 *  - all          â†’ total leads
 *  - new          â†’ leads whose owner.assignedTo is "Unassigned"
 *  - followUp     â†’ leads that have at least one scheduled follow-up
 *  - docsPending  â†’ leads whose documents.status is "Pending"
 *  - readyHandoff â†’ leads whose loan.status contains "Ready" (case-insensitive)
 *  - sentToCredit â†’ leads whose loan.status contains "Credit" (case-insensitive)
 *
 * @param {Array} leads
 * @returns {{ all: number, new: number, followUp: number, docsPending: number, readyHandoff: number, sentToCredit: number }}
 */
export function deriveFilterCounts(leads) {
  if (!leads?.length) {
    return {
      all: 0,
      new: 0,
      followUp: 0,
      docsPending: 0,
      readyHandoff: 0,
      sentToCredit: 0,
    };
  }

  return {
    all: leads.length,
    new: leads.filter((l) => l.owner?.assignedTo === "Unassigned").length,
    followUp: leads.filter((l) =>
      l.followUps?.some((f) => f.status === "Scheduled")
    ).length,
    docsPending: leads.filter((l) => l.documents?.status === "Pending").length,
    readyHandoff: leads.filter((l) =>
      /ready/i.test(l.loan?.status ?? "")
    ).length,
    sentToCredit: leads.filter((l) =>
      /credit/i.test(l.loan?.status ?? "")
    ).length,
  };
}

// ---------------------------------------------------------------------------
// Search + filter
// ---------------------------------------------------------------------------

const CHIP_FILTERS = {
  all: () => true,
  new: (l) => l.owner?.assignedTo === "Unassigned",
  followUp: (l) => l.followUps?.some((f) => f.status === "Scheduled"),
  docsPending: (l) => l.documents?.status === "Pending",
  readyHandoff: (l) => /ready/i.test(l.loan?.status ?? ""),
  sentToCredit: (l) => /credit/i.test(l.loan?.status ?? ""),
};

/**
 * Filters leads by active chip and search query.
 * Search matches: leadId, customer name, customer mobile.
 *
 * @param {Array} leads
 * @param {string} chip - one of the CHIP_FILTERS keys
 * @param {string} query - free-text search string
 * @returns {Array}
 */
export function filterLeads(leads, chip = "all", query = "") {
  if (!leads?.length) return [];

  const chipFn = CHIP_FILTERS[chip] ?? CHIP_FILTERS.all;
  const q = query.trim().toLowerCase();

  return leads.filter((lead) => {
    if (!chipFn(lead)) return false;
    if (!q) return true;

    const haystack = [
      lead.leadId,
      lead.customer?.name,
      lead.customer?.mobile,
      lead.customer?.email,
    ]
      .filter(Boolean)
      .join(" ")
      .toLowerCase();

    return haystack.includes(q);
  });
}

// ---------------------------------------------------------------------------
// Pagination helper
// ---------------------------------------------------------------------------

/**
 * Slices an array for the current page.
 * @param {Array} items
 * @param {number} page - 1-indexed
 * @param {number} pageSize
 * @returns {{ pageItems: Array, totalPages: number, totalItems: number }}
 */
export function paginate(items, page, pageSize) {
  const totalItems = items.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));
  const safePage = Math.min(Math.max(1, page), totalPages);
  const start = (safePage - 1) * pageSize;
  return {
    pageItems: items.slice(start, start + pageSize),
    totalPages,
    totalItems,
    currentPage: safePage,
    startIndex: totalItems === 0 ? 0 : start + 1,
    endIndex: Math.min(start + pageSize, totalItems),
  };
}

// ---------------------------------------------------------------------------
// Formatting helpers
// ---------------------------------------------------------------------------

/**
 * Formats a raw loan amount as an Indian-locale currency string.
 * e.g. 80000 â†’ "â‚¹80,000"
 * @param {number} amount
 * @returns {string}
 */
export function formatCurrency(amount) {
  if (amount == null || isNaN(amount)) return "â€”";
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}

/**
 * Formats an ISO date string to a human-readable format.
 * e.g. "2026-07-03T23:05:00Z" â†’ "3 Jul 2026, 11:05 pm"
 * @param {string} iso
 * @returns {string}
 */
export function formatDateTime(iso) {
  if (!iso) return "â€”";
  try {
    return new Intl.DateTimeFormat("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    }).format(new Date(iso));
  } catch {
    return iso;
  }
}

/**
 * Returns initials from a name string (up to 2 characters).
 * @param {string} name
 * @returns {string}
 */
export function getInitials(name) {
  if (!name) return "?";
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() ?? "")
    .join("");
}

/**
 * Returns a deterministic hue (0â€“360) from a string, used to color avatars.
 * @param {string} str
 * @returns {number}
 */
export function nameToHue(str) {
  if (!str) return 200;
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = str.charCodeAt(i) + ((hash << 5) - hash);
  }
  return Math.abs(hash) % 360;
}

/**
 * Normalises a loan type string to a short display label.
 * e.g. "Payday Loan" â†’ "payday"
 * @param {string} loanType
 * @returns {string}
 */
export function shortLoanType(loanType) {
  if (!loanType) return "";
  return loanType.replace(/\s*loan\s*/i, "").toLowerCase().trim() || loanType.toLowerCase();
}

/**
 * Derives a priority level from SLA status and loan amount.
 * @param {Object} lead
 * @returns {"HIGH"|"MEDIUM"|"LOW"}
 */
export function derivePriority(lead) {
  if (lead.sla?.status === "Breached") {
    const amount = lead.loan?.loanAmount ?? 0;
    if (amount >= 50000) return "HIGH";
    return "MEDIUM";
  }
  return "LOW";
}
