import React from "react";
import { Phone, ChevronRight } from "lucide-react";
import data from "../../data/leads.json";

const leads = data.crmDashboard?.users?.filter(u => u.id) || [];

const PriorityCallQueue = () => {
    return (
        <div className="flex flex-col h-full rounded-2xl border border-zinc-200 bg-white p-4 shadow-sm dark:border-zinc-700 dark:bg-zinc-800">
            {/* Header */}
            <div className="mb-4 flex items-center justify-between">
                <p className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-widest text-zinc-800 dark:text-zinc-100">
                    <Phone size={13} className="text-pink-500" />
                    Priority Call Queue
                </p>
                <span className="text-[11px] font-semibold text-zinc-400 uppercase tracking-widest">Next up</span>
            </div>

            {/* Rows */}
            <div className="flex flex-col flex-1 gap-1">
                {leads.map((lead, index) => (
                    <div
                        key={lead.id}
                        className={`flex items-center gap-3 rounded-lg px-2 py-2.5 transition-colors hover:bg-zinc-50 dark:hover:bg-zinc-700 ${index !== leads.length - 1 ? "border-b border-zinc-100 dark:border-zinc-700/50" : ""
                            }`}
                    >
                        {/* Left */}
                        <div className="flex items-center gap-3 min-w-0 flex-1">
                            {/* Avatar */}
                            <div
                                className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[11px] font-bold text-white ${lead.avatarColor}`}
                            >
                                {lead.initials}
                            </div>

                            {/* Details */}
                            <div className="min-w-0">
                                <p className="truncate text-[13px] font-semibold text-zinc-800 dark:text-zinc-100">
                                    {lead.name}
                                </p>
                                <p className="truncate text-[12px] text-zinc-500 dark:text-zinc-400">
                                    {lead.payday} payday • {lead.statusText}
                                </p>
                            </div>
                        </div>

                        {/* Right */}
                        <div className="flex items-center gap-3 shrink-0">
                            {/* Badge */}
                            <span
                                className={`rounded px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider
                                    ${lead.status === "Breached"
                                        ? "bg-red-50 text-red-500 dark:bg-red-500/10"
                                        : "bg-orange-50 text-orange-500 dark:bg-orange-500/10"
                                    }`}
                            >
                                {lead.status}
                            </span>

                            {/* Call Button */}
                            <button
                                type="button"
                                aria-label={`Call ${lead.name}`}
                                className="flex h-7 w-7 items-center justify-center rounded bg-blue-600 text-white hover:bg-blue-700 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-300"
                            >
                                <Phone size={12} />
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            {/* Footer */}
            <div className="mt-auto pt-4">
                <button
                    type="button"
                    className="flex w-full items-center justify-center gap-1 text-[12px] font-semibold text-blue-500 hover:text-blue-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-300 rounded"
                >
                    View Full Queue
                    <ChevronRight size={13} />
                </button>
            </div>
        </div>
    );
};

export default PriorityCallQueue;