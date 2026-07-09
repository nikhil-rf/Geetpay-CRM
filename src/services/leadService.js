// services/leadService.js
//
// Central place for all "Lead" related network calls.
// Every card on ViewLeadPage should read data via this service instead of
// importing data/leads.json directly, so swapping the mock for a real API
// later only requires changes in this one file.

import leadsMock from "../data/ViewLead.json";

const BASE_URL = import.meta.env?.VITE_API_BASE_URL || "/api/v1";

/**
 * Fetch a single lead by id.
 *
 * REAL API:
 * GET  {BASE_URL}/leads/:leadId
 * Headers: Authorization: Bearer <token>
 * Response: 200 -> Lead object (same shape as data/leads.json entries)
 *           404 -> { message: "Lead not found" }
 *           401 -> redirect to login
 */
export async function getLeadById(leadId) {
    // ---- REAL IMPLEMENTATION (uncomment when backend is ready) ----
    // const res = await fetch(`${BASE_URL}/leads/${leadId}`, {
    //   method: "GET",
    //   headers: {
    //     "Content-Type": "application/json",
    //     Authorization: `Bearer ${getAuthToken()}`,
    //   },
    // });
    // if (!res.ok) {
    //   throw new Error(`Failed to fetch lead ${leadId}: ${res.status}`);
    // }
    // return res.json();

    // ---- MOCK IMPLEMENTATION ----
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const lead = leadsMock[leadId];
            if (!lead) {
                reject(new Error(`Lead ${leadId} not found`));
                return;
            }
            resolve(lead);
        }, 250);
    });
}

/**
 * Update a document verification status (Verify / Reject).
 *
 * REAL API:
 * PATCH {BASE_URL}/leads/:leadId/documents/:documentId
 * Body: { status: "verified" | "rejected" }
 */
export async function updateDocumentStatus(leadId, documentId, status) {
    // ---- REAL IMPLEMENTATION ----
    // const res = await fetch(`${BASE_URL}/leads/${leadId}/documents/${documentId}`, {
    //   method: "PATCH",
    //   headers: {
    //     "Content-Type": "application/json",
    //     Authorization: `Bearer ${getAuthToken()}`,
    //   },
    //   body: JSON.stringify({ status }),
    // });
    // if (!res.ok) throw new Error("Failed to update document status");
    // return res.json();

    // ---- MOCK IMPLEMENTATION ----
    return new Promise((resolve) => {
        setTimeout(() => resolve({ documentId, status }), 200);
    });
}

/**
 * Save the call disposition / follow-up captured in the Call Workspace card.
 *
 * REAL API:
 * POST {BASE_URL}/leads/:leadId/calls
 * Body: { disposition, subDisposition, nextFollowUp, notes }
 */
export async function saveCallUpdate(leadId, payload) {
    // ---- REAL IMPLEMENTATION ----
    // const res = await fetch(`${BASE_URL}/leads/${leadId}/calls`, {
    //   method: "POST",
    //   headers: {
    //     "Content-Type": "application/json",
    //     Authorization: `Bearer ${getAuthToken()}`,
    //   },
    //   body: JSON.stringify(payload),
    // });
    // if (!res.ok) throw new Error("Failed to save call update");
    // return res.json();

    // ---- MOCK IMPLEMENTATION ----
    return new Promise((resolve) => {
        setTimeout(() => resolve({ ok: true, ...payload }), 200);
    });
}

/**
 * Reject a loan lead application.
 *
 * REAL API:
 * POST {BASE_URL}/leads/:leadId/reject
 * Body: { reason: string }
 */
export async function rejectLead(leadId, reason) {
    // ---- REAL IMPLEMENTATION ----
    // const res = await fetch(`${BASE_URL}/leads/${leadId}/reject`, {
    //   method: "POST",
    //   headers: {
    //     "Content-Type": "application/json",
    //     Authorization: `Bearer ${getAuthToken()}`,
    //   },
    //   body: JSON.stringify({ reason }),
    // });
    // if (!res.ok) throw new Error("Failed to reject lead");
    // return res.json();

    // ---- MOCK IMPLEMENTATION ----
    if (!reason || !reason.trim()) {
        return Promise.reject(new Error("Rejection reason is required"));
    }
    return new Promise((resolve) => {
        setTimeout(() => resolve({ ok: true }), 200);
    });
}
