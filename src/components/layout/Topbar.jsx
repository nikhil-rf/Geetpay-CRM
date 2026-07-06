import React from "react";
import {
  Search,
  Download,
  Zap,
  ChevronDown,
  UserCircle2,
  Sun,
  Moon,
} from "lucide-react";
import logo from "../../assets/logo.png";
import { useTheme } from "../../context/ThemeContext.jsx";

export default function TopBar() {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  return (
    <header className="w-full border-b border-zinc-200 bg-white dark:border-zinc-700 dark:bg-zinc-800">
      <div className="flex h-14 items-center gap-2 px-3 sm:gap-3 sm:px-4">

        {/* Brand pill */}
        <div className="flex shrink-0 items-center gap-2 rounded-lg border border-zinc-200 px-2.5 py-[7px] dark:border-zinc-700 sm:px-3">
          <img src={logo} alt="GeetPay" className="h-8 w-26" />
        </div>

        {/* Search */}
        <div className="flex min-w-0 flex-1 items-center gap-2 rounded-lg border border-zinc-200 bg-white px-3 py-1.75 focus-within:border-zinc-300 focus-within:ring-2 focus-within:ring-zinc-100 dark:border-zinc-700 dark:bg-zinc-900 dark:focus-within:border-zinc-500 dark:focus-within:ring-zinc-800 sm:max-w-md">
          <Search className="h-4 w-4 shrink-0 text-zinc-400 dark:text-zinc-500" />

          <input
            type="text"
            placeholder="Search leads, reports..."
            className="min-w-0 flex-1 bg-transparent text-[13px] text-zinc-700 placeholder:text-zinc-400 focus:outline-none dark:text-zinc-200 dark:placeholder:text-zinc-500"
          />

          <kbd className="ml-auto hidden shrink-0 rounded border border-zinc-200 bg-zinc-50 px-1.5 py-0.5 text-[11px] font-medium text-zinc-400 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-500 sm:inline-block">
            âŒ˜K
          </kbd>
        </div>

        {/* Right actions */}
        <div className="ml-auto flex shrink-0 items-center gap-2">

          {/* Export */}
          <button className="hidden items-center gap-1.5 rounded-lg border border-zinc-200 px-3 py-1.75 text-[13px] font-medium text-zinc-600 hover:bg-zinc-50 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-700 sm:flex">
            <Download className="h-3.5 w-3.5" />
            Export
          </button>

          {/* Online status */}
          <button className="flex items-center gap-1.5 rounded-lg bg-emerald-50 px-3 py-1.75 text-[13px] font-medium text-emerald-600 hover:bg-emerald-100 dark:bg-emerald-900/40 dark:text-emerald-400 dark:hover:bg-emerald-900/60">
            <Zap className="h-3.5 w-3.5" fill="currentColor" />
            Online
          </button>

          {/* â”€â”€ Dark / Light theme toggle â”€â”€ */}
          <button
            onClick={toggleTheme}
            aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
            title={isDark ? "Switch to light mode" : "Switch to dark mode"}
            className={[
              "relative flex h-8 w-8 items-center justify-center overflow-hidden",
              "rounded-lg border transition-colors duration-200",
              "focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-1",
              isDark
                ? "border-zinc-600 bg-zinc-700 text-amber-400 hover:bg-zinc-600"
                : "border-zinc-200 bg-white text-zinc-500 hover:bg-zinc-50",
            ].join(" ")}
          >
            {/* Sun icon â€” visible in light mode, slides out in dark */}
            <Sun
              className={[
                "absolute h-4 w-4 transition-all duration-300",
                isDark
                  ? "tranzinc-y-8 rotate-90 opacity-0"
                  : "tranzinc-y-0 rotate-0 opacity-100",
              ].join(" ")}
              strokeWidth={2}
            />

            {/* Moon icon â€” visible in dark mode, slides in from above */}
            <Moon
              className={[
                "absolute h-4 w-4 transition-all duration-300",
                isDark
                  ? "tranzinc-y-0 rotate-0 opacity-100"
                  : "-tranzinc-y-8 -rotate-90 opacity-0",
              ].join(" ")}
              strokeWidth={2}
            />
          </button>

          <div className="hidden h-6 w-px bg-zinc-200 dark:bg-zinc-700 md:block" />

          {/* User menu â€” desktop */}
          <button className="hidden items-center gap-1.5 rounded-lg py-1 pl-1 pr-1 hover:bg-zinc-50 dark:hover:bg-zinc-700 md:flex">
            <UserCircle2 className="h-6 w-6 text-zinc-300 dark:text-zinc-500" strokeWidth={1.5} />
            <span className="text-[13px] font-medium text-zinc-600 dark:text-zinc-300">
              GeetPay Telecaller
            </span>
            <ChevronDown className="h-3.5 w-3.5 text-zinc-400 dark:text-zinc-500" />
          </button>

          {/* Compact avatar-only trigger for small screens */}
          <button className="flex h-8 w-8 items-center justify-center rounded-lg hover:bg-zinc-50 dark:hover:bg-zinc-700 md:hidden">
            <UserCircle2 className="h-6 w-6 text-zinc-300 dark:text-zinc-500" strokeWidth={1.5} />
          </button>

        </div>
      </div>
    </header>
  );
}
