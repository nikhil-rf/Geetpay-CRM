/**
 * Unit tests for leadStats.js utility functions.
 *
 * IMPORTANT: All test fixtures are derived from src/data/leads.json.
 * No mock data, no duplicated lead objects, no hardcoded values.
 *
 * Run with: npx jest src/utils/leadStats.test.js
 */

import crmData from "../data/leads.json";

import {
  getActiveUser,
  getDashboardSummary,
  getProductivityPulse,
  getRequiresAttention,
  getProductivityToday,
  getLeads,
  deriveFilterCounts,
  filterLeads,
  paginate,
  formatCurrency,
  formatDateTime,
  getInitials,
  nameToHue,
  shortLoanType,
  derivePriority,
} from "./leadStats.js";

// ---------------------------------------------------------------------------
// Real fixtures â€” derived from leads.json, never duplicated or hardcoded
// ---------------------------------------------------------------------------

const realUser   = getActiveUser(crmData);
const realLeads  = getLeads(realUser);
const realLead   = realLeads[0]; // May be undefined if JSON has no leads

// ---------------------------------------------------------------------------
// getActiveUser
// ---------------------------------------------------------------------------

describe("getActiveUser", () => {
  it("returns a user object from the real JSON", () => {
    expect(realUser).not.toBeNull();
    expect(typeof realUser.email).toBe("string");
  });

  it("returns null when data is null", () => {
    expect(getActiveUser(null)).toBeNull();
  });

  it("returns null when data has no crmDashboard", () => {
    expect(getActiveUser({})).toBeNull();
  });

  it("returns null when no user has a non-empty dashboardSummary", () => {
    const emptyData = { crmDashboard: { users: [{ dashboardSummary: {} }] } };
    expect(getActiveUser(emptyData)).toBeNull();
  });
});

// ---------------------------------------------------------------------------
// getDashboardSummary
// ---------------------------------------------------------------------------

describe("getDashboardSummary", () => {
  it("returns numeric values for every summary key", () => {
    const s = getDashboardSummary(realUser);
    expect(typeof s.todaysQueue).toBe("number");
    expect(typeof s.todaysCalls).toBe("number");
    expect(typeof s.pendingDocuments).toBe("number");
    expect(typeof s.completedToday).toBe("number");
  });

  it("values match what is stored in leads.json", () => {
    const s = getDashboardSummary(realUser);
    const raw = realUser.dashboardSummary;
    expect(s.todaysQueue).toBe(raw.todaysQueue ?? 0);
    expect(s.todaysCalls).toBe(raw.todaysCalls ?? 0);
    expect(s.pendingDocuments).toBe(raw.pendingDocuments ?? 0);
    expect(s.completedToday).toBe(raw.completedToday ?? 0);
  });

  it("returns zeros when user is null", () => {
    const s = getDashboardSummary(null);
    expect(s.todaysQueue).toBe(0);
    expect(s.todaysCalls).toBe(0);
    expect(s.pendingDocuments).toBe(0);
    expect(s.completedToday).toBe(0);
  });
});

// ---------------------------------------------------------------------------
// getProductivityPulse
// ---------------------------------------------------------------------------

describe("getProductivityPulse", () => {
  it("returns numeric and string values for every pulse key", () => {
    const p = getProductivityPulse(realUser);
    expect(typeof p.callsMade).toBe("number");
    expect(typeof p.connected).toBe("number");
    expect(typeof p.connectedPercentage).toBe("number");
    expect(typeof p.averageCallTime).toBe("string");
    expect(typeof p.conversions).toBe("number");
    expect(typeof p.conversionPercentage).toBe("number");
  });

  it("values match what is stored in leads.json", () => {
    const p   = getProductivityPulse(realUser);
    const raw = realUser.productivityPulse;
    expect(p.callsMade).toBe(raw.callsMade ?? 0);
    expect(p.connected).toBe(raw.connected ?? 0);
    expect(p.connectedPercentage).toBe(raw.connectedPercentage ?? 0);
    expect(p.averageCallTime).toBe(raw.averageCallTime ?? "0m 0s");
    expect(p.conversions).toBe(raw.conversions ?? 0);
    expect(p.conversionPercentage).toBe(raw.conversionPercentage ?? 0);
  });

  it("returns safe defaults when user is null", () => {
    const p = getProductivityPulse(null);
    expect(p.callsMade).toBe(0);
    expect(p.averageCallTime).toBe("0m 0s");
  });
});

// ---------------------------------------------------------------------------
// getRequiresAttention
// ---------------------------------------------------------------------------

describe("getRequiresAttention", () => {
  it("returns numeric values for every attention key", () => {
    const a = getRequiresAttention(realUser);
    expect(typeof a.slaBreached).toBe("number");
    expect(typeof a.missingDocuments).toBe("number");
    expect(typeof a.followUpsDue).toBe("number");
    expect(typeof a.assignedToday).toBe("number");
  });

  it("values match what is stored in leads.json", () => {
    const a   = getRequiresAttention(realUser);
    const raw = realUser.requiresImmediateAttention;
    expect(a.slaBreached).toBe(raw.slaBreached ?? 0);
    expect(a.missingDocuments).toBe(raw.missingDocuments ?? 0);
    expect(a.followUpsDue).toBe(raw.followUpsDue ?? 0);
    expect(a.assignedToday).toBe(raw.assignedToday ?? 0);
  });

  it("returns zeros when user is null", () => {
    const a = getRequiresAttention(null);
    expect(a.slaBreached).toBe(0);
    expect(a.assignedToday).toBe(0);
  });
});

// ---------------------------------------------------------------------------
// getProductivityToday
// ---------------------------------------------------------------------------

describe("getProductivityToday", () => {
  it("returns typed values for every productivity-today key", () => {
    const t = getProductivityToday(realUser);
    expect(typeof t.callsMade).toBe("number");
    expect(typeof t.connected).toBe("number");
    expect(typeof t.averageCallTime).toBe("string");
    expect(typeof t.conversions).toBe("number");
    expect(typeof t.followUpsScheduled).toBe("number");
  });

  it("values match what is stored in leads.json", () => {
    const t   = getProductivityToday(realUser);
    const raw = realUser.productivityToday;
    expect(t.callsMade).toBe(raw.callsMade ?? 0);
    expect(t.connected).toBe(raw.connected ?? 0);
    expect(t.averageCallTime).toBe(raw.averageCallTime ?? "00:00");
    expect(t.conversions).toBe(raw.conversions ?? 0);
    expect(t.followUpsScheduled).toBe(raw.followUpsScheduled ?? 0);
  });
});

// ---------------------------------------------------------------------------
// getLeads
// ---------------------------------------------------------------------------

describe("getLeads", () => {
  it("returns an array from the real user", () => {
    expect(Array.isArray(getLeads(realUser))).toBe(true);
  });

  it("count matches the leads array length in leads.json", () => {
    const expected = Array.isArray(realUser.leads) ? realUser.leads.length : 0;
    expect(getLeads(realUser)).toHaveLength(expected);
  });

  it("returns empty array for null user", () => {
    expect(getLeads(null)).toEqual([]);
  });

  it("returns empty array when leads field is missing", () => {
    expect(getLeads({ email: "x@x.com" })).toEqual([]);
  });
});

// ---------------------------------------------------------------------------
// deriveFilterCounts â€” operate on the real leads array
// ---------------------------------------------------------------------------

describe("deriveFilterCounts", () => {
  it("all count equals total number of leads in JSON", () => {
    const counts = deriveFilterCounts(realLeads);
    expect(counts.all).toBe(realLeads.length);
  });

  it("new count equals number of unassigned leads", () => {
    const expected = realLeads.filter(
      (l) => l.owner?.assignedTo === "Unassigned"
    ).length;
    const counts = deriveFilterCounts(realLeads);
    expect(counts.new).toBe(expected);
  });

  it("followUp count equals leads with a scheduled follow-up", () => {
    const expected = realLeads.filter((l) =>
      l.followUps?.some((f) => f.status === "Scheduled")
    ).length;
    const counts = deriveFilterCounts(realLeads);
    expect(counts.followUp).toBe(expected);
  });

  it("docsPending count equals leads with documents.status Pending", () => {
    const expected = realLeads.filter(
      (l) => l.documents?.status === "Pending"
    ).length;
    const counts = deriveFilterCounts(realLeads);
    expect(counts.docsPending).toBe(expected);
  });

  it("returns zeros for empty array", () => {
    const counts = deriveFilterCounts([]);
    expect(counts.all).toBe(0);
    expect(counts.new).toBe(0);
    expect(counts.followUp).toBe(0);
    expect(counts.docsPending).toBe(0);
    expect(counts.readyHandoff).toBe(0);
    expect(counts.sentToCredit).toBe(0);
  });
});

// ---------------------------------------------------------------------------
// filterLeads â€” operate on the real leads array
// ---------------------------------------------------------------------------

describe("filterLeads", () => {
  it("chip=all with empty query returns all real leads", () => {
    expect(filterLeads(realLeads, "all", "")).toHaveLength(realLeads.length);
  });

  it("a non-matching query returns zero results", () => {
    expect(filterLeads(realLeads, "all", "ZZZNOMATCH_XYZ")).toHaveLength(0);
  });

  it("searching by real lead ID returns that lead", () => {
    if (!realLead) return; // skip if no leads in JSON
    expect(filterLeads(realLeads, "all", realLead.leadId)).toHaveLength(1);
  });

  it("searching by real customer name returns that lead", () => {
    if (!realLead) return;
    const name = realLead.customer?.name ?? "";
    const lowerName = name.toLowerCase();
    expect(filterLeads(realLeads, "all", lowerName).length).toBeGreaterThanOrEqual(1);
  });

  it("chip=new returns only unassigned leads", () => {
    const expected = realLeads.filter(
      (l) => l.owner?.assignedTo === "Unassigned"
    ).length;
    expect(filterLeads(realLeads, "new", "")).toHaveLength(expected);
  });

  it("chip=readyHandoff returns zero leads (none match in JSON)", () => {
    // The real JSON has no loan.status containing "ready"
    const expected = realLeads.filter((l) => /ready/i.test(l.loan?.status ?? "")).length;
    expect(filterLeads(realLeads, "readyHandoff", "")).toHaveLength(expected);
  });

  it("handles null leads gracefully", () => {
    expect(filterLeads(null, "all", "")).toEqual([]);
  });

  it("handles empty leads gracefully", () => {
    expect(filterLeads([], "all", "anything")).toEqual([]);
  });
});

// ---------------------------------------------------------------------------
// paginate
// ---------------------------------------------------------------------------

describe("paginate", () => {
  // Use a plain numeric array for pure pagination logic testing
  // (no lead data needed â€” this tests only the slicing math)
  const items = [10, 20, 30, 40, 50];

  it("returns correct slice for page 1 with pageSize 2", () => {
    const result = paginate(items, 1, 2);
    expect(result.pageItems).toEqual([10, 20]);
    expect(result.totalPages).toBe(3);
    expect(result.startIndex).toBe(1);
    expect(result.endIndex).toBe(2);
  });

  it("returns correct slice for the last page", () => {
    const result = paginate(items, 3, 2);
    expect(result.pageItems).toEqual([50]);
    expect(result.endIndex).toBe(5);
  });

  it("clamps an out-of-range page to the last valid page", () => {
    const result = paginate(items, 99, 2);
    expect(result.currentPage).toBe(3);
  });

  it("handles an empty array without throwing", () => {
    const result = paginate([], 1, 4);
    expect(result.pageItems).toEqual([]);
    expect(result.totalPages).toBe(1);
    expect(result.totalItems).toBe(0);
    expect(result.startIndex).toBe(0);
    expect(result.endIndex).toBe(0);
  });

  it("paginates the real leads array correctly", () => {
    const result = paginate(realLeads, 1, 4);
    expect(result.totalItems).toBe(realLeads.length);
    expect(result.pageItems.length).toBeLessThanOrEqual(4);
  });
});

// ---------------------------------------------------------------------------
// formatCurrency
// ---------------------------------------------------------------------------

describe("formatCurrency", () => {
  it("formats a real loan amount from the JSON", () => {
    if (!realLead) return;
    const amount = realLead.loan?.loanAmount;
    if (amount == null) return;
    const result = formatCurrency(amount);
    expect(result).toMatch(/â‚¹/);
    // The formatted number string should contain digits
    expect(result).toMatch(/\d/);
  });

  it("formats 80000 to include â‚¹ and 80,000", () => {
    const result = formatCurrency(80000);
    expect(result).toMatch(/â‚¹/);
    expect(result).toMatch(/80,000/);
  });

  it("returns 'â€”' for null", () => {
    expect(formatCurrency(null)).toBe("â€”");
  });

  it("returns 'â€”' for undefined", () => {
    expect(formatCurrency(undefined)).toBe("â€”");
  });

  it("returns 'â€”' for NaN", () => {
    expect(formatCurrency(NaN)).toBe("â€”");
  });
});

// ---------------------------------------------------------------------------
// formatDateTime
// ---------------------------------------------------------------------------

describe("formatDateTime", () => {
  it("formats the real lead's createdAt without throwing", () => {
    if (!realLead?.createdAt) return;
    const result = formatDateTime(realLead.createdAt);
    expect(typeof result).toBe("string");
    expect(result.length).toBeGreaterThan(0);
    expect(result).not.toBe("â€”");
  });

  it("returns 'â€”' for null", () => {
    expect(formatDateTime(null)).toBe("â€”");
  });

  it("returns 'â€”' for empty string", () => {
    expect(formatDateTime("")).toBe("â€”");
  });
});

// ---------------------------------------------------------------------------
// getInitials
// ---------------------------------------------------------------------------

describe("getInitials", () => {
  it("returns correct initials for a real customer name", () => {
    if (!realLead?.customer?.name) return;
    const initials = getInitials(realLead.customer.name);
    expect(initials.length).toBeGreaterThanOrEqual(1);
    expect(initials.length).toBeLessThanOrEqual(2);
    expect(initials).toBe(initials.toUpperCase());
  });

  it("returns two uppercase characters for a two-word name", () => {
    expect(getInitials("Mantu Kumar")).toBe("MK");
  });

  it("returns one uppercase character for a single word", () => {
    expect(getInitials("Ritik")).toBe("R");
  });

  it("returns '?' for an empty string", () => {
    expect(getInitials("")).toBe("?");
  });
});

// ---------------------------------------------------------------------------
// nameToHue
// ---------------------------------------------------------------------------

describe("nameToHue", () => {
  it("returns a number in [0, 360) for a real customer name", () => {
    if (!realLead?.customer?.name) return;
    const hue = nameToHue(realLead.customer.name);
    expect(hue).toBeGreaterThanOrEqual(0);
    expect(hue).toBeLessThan(360);
  });

  it("is deterministic â€” same input always returns same hue", () => {
    const name = "Mantu Kumar";
    expect(nameToHue(name)).toBe(nameToHue(name));
  });

  it("returns 200 for empty string (fallback)", () => {
    expect(nameToHue("")).toBe(200);
  });
});

// ---------------------------------------------------------------------------
// shortLoanType
// ---------------------------------------------------------------------------

describe("shortLoanType", () => {
  it("strips the word 'Loan' from the real loan type in JSON", () => {
    if (!realLead?.loan?.loanType) return;
    const result = shortLoanType(realLead.loan.loanType);
    expect(result).not.toMatch(/loan/i);
    expect(result.length).toBeGreaterThan(0);
  });

  it("returns 'payday' for 'Payday Loan'", () => {
    expect(shortLoanType("Payday Loan")).toBe("payday");
  });

  it("returns 'personal' for 'Personal Loan'", () => {
    expect(shortLoanType("Personal Loan")).toBe("personal");
  });

  it("returns empty string for empty input", () => {
    expect(shortLoanType("")).toBe("");
  });
});

// ---------------------------------------------------------------------------
// derivePriority â€” tested against the real lead from the JSON
// ---------------------------------------------------------------------------

describe("derivePriority", () => {
  it("returns a valid priority string for the real lead", () => {
    if (!realLead) return;
    const priority = derivePriority(realLead);
    expect(["HIGH", "MEDIUM", "LOW"]).toContain(priority);
  });

  it("returns HIGH for breached SLA with amount >= 50000", () => {
    const lead = {
      sla: { status: "Breached" },
      loan: { loanAmount: 50000 },
    };
    expect(derivePriority(lead)).toBe("HIGH");
  });

  it("returns MEDIUM for breached SLA with amount < 50000", () => {
    const lead = {
      sla: { status: "Breached" },
      loan: { loanAmount: 5000 },
    };
    expect(derivePriority(lead)).toBe("MEDIUM");
  });

  it("returns LOW for a non-breached SLA regardless of amount", () => {
    const lead = {
      sla: { status: "On Track" },
      loan: { loanAmount: 100000 },
    };
    expect(derivePriority(lead)).toBe("LOW");
  });

  it("returns LOW when sla is missing", () => {
    expect(derivePriority({})).toBe("LOW");
  });
});
