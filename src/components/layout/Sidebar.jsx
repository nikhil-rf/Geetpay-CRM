import React from "react";
import {
  LayoutDashboard,
  Users,
  TrendingUp,
  FileText,
} from "lucide-react";

const NAV_ITEMS = [
  { icon: LayoutDashboard, label: "Dashboard", active: false },
  { icon: Users, label: "Leads", active: true },
  { icon: TrendingUp, label: "Analytics", active: false },
  { icon: FileText, label: "Reports", active: false },
];

export default function Sidebar() {
  return (
    <aside className="flex w-12 flex-col items-center border-r border-zinc-200 bg-white py-3 gap-1 dark:border-zinc-700 dark:bg-zinc-800">
      {/* Logo avatar */}
      <div className="mb-3 flex h-8 w-8 items-center justify-center rounded-full bg-blue-600">
        <span className="text-[11px] font-bold text-white">G</span>
      </div>

      {NAV_ITEMS.map(({ icon: Icon, label, active }) => (
        <button
          key={label}
          type="button"
          aria-label={label}
          title={label}
          className={[
            "flex h-9 w-9 items-center justify-center rounded-lg transition-colors",
            "focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400",
            active
              ? "bg-blue-50 text-blue-600 dark:bg-blue-900/40 dark:text-blue-400"
              : "text-zinc-400 hover:bg-zinc-100 hover:text-zinc-600 dark:text-zinc-500 dark:hover:bg-zinc-700 dark:hover:text-zinc-300",
          ].join(" ")}
        >
          <Icon size={18} />
        </button>
      ))}
    </aside>
  );
}
