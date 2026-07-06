/**
 * Leads API module.
 * Currently reads from the local leads.json file.
 * Replace the import with a real fetch() call when a backend is available.
 */
export async function fetchLeads() {
  const module = await import("../data/leads.json");
  return module.default;
}
