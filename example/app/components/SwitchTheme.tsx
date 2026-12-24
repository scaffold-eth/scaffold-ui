"use client";

import { useSyncExternalStore } from "react";
import { useTheme } from "next-themes";
import { MoonIcon, SunIcon } from "@heroicons/react/24/outline";

const subscribeNoop = () => () => {};

export const SwitchTheme = ({ className }: { className?: string }) => {
  const { setTheme, resolvedTheme } = useTheme();
  // false on the server and during hydration, true once mounted on the client
  const mounted = useSyncExternalStore(
    subscribeNoop,
    () => true,
    () => false,
  );

  const isDarkMode = resolvedTheme === "dark";

  const handleToggle = () => {
    if (isDarkMode) {
      setTheme("light");
      return;
    }
    setTheme("dark");
  };

  if (!mounted) return null;

  return (
    <div className={`fixed bottom-6 right-6 z-50 flex items-center space-x-3 p-3 shadow-lg ${className}`}>
      {/* Custom Toggle Switch */}
      <button
        onClick={handleToggle}
        className="relative inline-flex h-6 w-11 items-center transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-opacity-50 bg-[var(--color-sui-primary-subtle)] dark:bg-[var(--color-sui-primary)] focus:ring-[var(--color-sui-primary)]"
        aria-label={`Switch to ${isDarkMode ? "light" : "dark"} theme`}
      >
        {/* Toggle Circle */}
        <span
          className={`inline-block h-4 w-4 transform transition-transform duration-200 ease-in-out bg-[var(--color-sui-primary)] dark:bg-[var(--color-sui-primary-content)]  ${
            isDarkMode ? "translate-x-6" : "translate-x-1"
          }`}
        />
      </button>

      {/* Icon Display */}
      <div className="flex items-center justify-center w-6 h-6">
        {isDarkMode ? (
          <MoonIcon className="h-5 w-5 transition-colors duration-200 ease-in-out text-[var(--color-sui-primary-content)]" />
        ) : (
          <SunIcon className="h-5 w-5 transition-colors duration-200 ease-in-out text-[var(--color-sui-primary)]" />
        )}
      </div>
    </div>
  );
};
