"use client";

import { useEffect } from "react";

export default function ThemeToggle() {
  useEffect(() => {
    const root = document.documentElement;
    const media = window.matchMedia("(prefers-color-scheme: dark)");

    const applySystemTheme = (matchesDark: boolean) => {
      root.classList.toggle("dark", matchesDark);
      root.style.colorScheme = matchesDark ? "dark" : "light";
    };

    if (!localStorage.getItem("devon-theme")) {
      applySystemTheme(media.matches);
    }

    const handleMediaChange = (e: MediaQueryListEvent) => {
      if (!localStorage.getItem("devon-theme")) {
        applySystemTheme(e.matches);
      }
    };
    media.addEventListener("change", handleMediaChange);
    return () => media.removeEventListener("change", handleMediaChange);
  }, []);

  const toggleTheme = () => {
    const root = document.documentElement;
    const nextDark = !root.classList.contains("dark");
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;

    root.classList.toggle("dark", nextDark);
    root.style.colorScheme = nextDark ? "dark" : "light";

    // When matching the device theme again, clear override so OS changes keep auto-syncing
    if (nextDark === prefersDark) {
      localStorage.removeItem("devon-theme");
    } else {
      localStorage.setItem("devon-theme", nextDark ? "dark" : "light");
    }
  };

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label="Switch light or dark theme"
      title="Switch theme"
      className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-[#0F172A] transition-colors duration-200 hover:bg-[#EAF2FA] hover:text-[#1D4ED8] dark:text-slate-200 dark:hover:bg-slate-800 dark:hover:text-[#60A5FA] cursor-pointer"
    >
      <SunIcon className="h-[19px] w-[19px] rotate-0 scale-100 transition-all duration-300 dark:-rotate-90 dark:scale-0" />
      <MoonIcon className="absolute h-[19px] w-[19px] rotate-90 scale-0 transition-all duration-300 dark:rotate-0 dark:scale-100" />
    </button>
  );
}

function SunIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      className={className}
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="4" />
      <path
        strokeLinecap="round"
        d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32l1.41 1.41M2 12h2m16 0h2M4.93 19.07l1.41-1.41m11.32-11.32l1.41-1.41"
      />
    </svg>
  );
}

function MoonIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      className={className}
      aria-hidden="true"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z"
      />
    </svg>
  );
}
