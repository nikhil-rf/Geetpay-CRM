// pages/ViewLeadPage.jsx
import { useEffect, useState, useCallback } from "react";
import { useParams } from "react-router-dom";
import {
  LeadHeader,
  LeadSummaryCard,
  NextBestActionCard,
  LeadProgressStepper,
  StatsOverview,
  CustomerDetailsCard,
  LeadStatusCard,
  DocumentVerificationCard,
  CallWorkspaceCard,
  ApplicationReadinessCard,
  ReadyForCreditCard,
} from "../components/ViewLeadCards";
import {
  getLeadById,
  updateDocumentStatus,
  saveCallUpdate,
  rejectLead,
} from "../services/leadService";

/**
 * ViewLeadPage
 *
 * Fetches a single lead (by id) and renders it as a set of cards.
 * Each card is a self-contained component under components/ViewLeadCards/
 * and only receives the slice of data + handlers it needs.
 *
 * Props:
 *  - leadId: string, id of the lead to display. Falls back to a demo id
 *    so the page still renders something sensible during local dev.
 */
export default function ViewLeadPage({ leadId: propLeadId }) {
  const { leadId: paramLeadId } = useParams();
  const leadId = propLeadId || paramLeadId || "110000";

  const [lead, setLead] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [savingCall, setSavingCall] = useState(false);

  const loadLead = useCallback(async () => {
    if (!leadId) {
      setError("No lead id provided");
      setLoading(false);
      return;
    }
    setLoading(true);
    setError(null);
    try {
      const data = await getLeadById(leadId);
      setLead(data);
    } catch (err) {
      setError(err.message || "Something went wrong while loading this lead");
    } finally {
      setLoading(false);
    }
  }, [leadId]);

  useEffect(() => {
    loadLead();
  }, [loadLead]);

  const handleDocumentStatusChange = async (documentId, status) => {
    // optimistic update, rolled back if the API call fails
    setLead((prev) => ({
      ...prev,
      documents: prev.documents.map((d) => (d.id === documentId ? { ...d, status } : d)),
    }));
    try {
      await updateDocumentStatus(leadId, documentId, status);
    } catch (err) {
      loadLead(); // re-sync with server truth on failure
    }
  };

  const handleLeadStatusFieldChange = (field, value) => {
    setLead((prev) => ({
      ...prev,
      leadStatusInfo: { ...prev.leadStatusInfo, [field]: value },
    }));
    // NOTE: wire this up to a PATCH /leads/:id endpoint once available
  };

  const handleSaveCallUpdate = async (payload) => {
    setSavingCall(true);
    try {
      await saveCallUpdate(leadId, payload);
      setLead((prev) => ({ ...prev, callWorkspace: { ...prev.callWorkspace, ...payload } }));
    } catch (err) {
      // surface a lightweight inline error rather than crashing the page
      setError("Could not save call update. Please try again.");
    } finally {
      setSavingCall(false);
    }
  };

  const handleRejectLead = async (reason) => {
    try {
      await rejectLead(leadId, reason);
      setLead((prev) => ({ ...prev, status: "REJECTED" }));
    } catch (err) {
      setError(err.message || "Could not reject this lead");
    }
  };

  if (loading) return <PageState message="Loading lead details..." />;
  if (error && !lead) return <PageState message={error} isError onRetry={loadLead} />;
  if (!lead) return null;

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-zinc-900">
      <LeadHeader
        lead={lead}
        onCallCustomer={() => {}}
        onWhatsApp={() => {}}
        onRequestDocs={() => {}}
        onAddNote={() => {}}
      />

      {error && (
        <div className="mx-4 mt-3 rounded-lg bg-red-50 px-3 py-2 text-xs text-red-600">
          {error}
        </div>
      )}

      <main className="mx-auto grid max-w-6xl grid-cols-1 gap-4 p-4 lg:grid-cols-3">
        {/* Main column */}
        <div className="space-y-4 lg:col-span-2">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <LeadSummaryCard lead={lead} />
            <NextBestActionCard
              action={lead.missingDocuments}
              onToggleWhatsApp={() => {}}
              onCopyLink={() => {}}
            />
          </div>

          <LeadProgressStepper steps={lead.progressSteps} />
          <StatsOverview stats={lead.stats} />
          <CustomerDetailsCard details={lead.customerDetails} onEdit={() => {}} />
          <DocumentVerificationCard
            documents={lead.documents}
            onUpdateStatus={handleDocumentStatusChange}
          />
        </div>

        {/* Side column */}
        <div className="space-y-4">
          <LeadStatusCard
            info={lead.leadStatusInfo}
            onChange={handleLeadStatusFieldChange}
            onRejectLead={handleRejectLead}
          />
          <CallWorkspaceCard
            callWorkspace={lead.callWorkspace}
            onSave={handleSaveCallUpdate}
            saving={savingCall}
          />
          <ApplicationReadinessCard readiness={lead.applicationReadiness} />
          <ReadyForCreditCard
            readyForCredit={lead.readyForCredit}
            onSendToCreditReview={() => {}}
          />
        </div>
      </main>
    </div>
  );
}

function PageState({ message, isError, onRetry }) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50 dark:bg-zinc-900">
      <div className="text-center">
        <p className={isError ? "text-sm text-red-600" : "text-sm text-slate-500"}>{message}</p>
        {isError && onRetry && (
          <button
            type="button"
            onClick={onRetry}
            className="mt-3 rounded-lg bg-blue-600 px-4 py-1.5 text-xs font-medium text-white hover:bg-blue-700"
          >
            Retry
          </button>
        )}
      </div>
    </div>
  );
}
