"use client";

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

type Theme = "light" | "dark" | "system";

interface ThemeState {
  theme: Theme;
  resolvedTheme: "light" | "dark";
  setTheme: (theme: Theme) => void;
  initializeTheme: () => void;
}

export const useThemeStore = create<ThemeState>()(
  persist(
    (set, get) => ({
      theme: "system",
      resolvedTheme: "light",

      setTheme: (theme: Theme) => {
        set({ theme });
        if (typeof window !== "undefined") {
          const resolved = theme === "system"
            ? (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light")
            : theme;
          document.documentElement.setAttribute("data-theme", resolved);
          set({ resolvedTheme: resolved });
        }
      },

      initializeTheme: () => {
        if (typeof window === "undefined") return;

        const stored = get().theme;
        const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
        const resolved = stored === "system"
          ? (mediaQuery.matches ? "dark" : "light")
          : stored;

        document.documentElement.setAttribute("data-theme", resolved);
        set({ resolvedTheme: resolved });

        // Listen for system theme changes
        const handleChange = (e: MediaQueryListEvent) => {
          if (get().theme === "system") {
            const newResolved = e.matches ? "dark" : "light";
            document.documentElement.setAttribute("data-theme", newResolved);
            set({ resolvedTheme: newResolved });
          }
        };

        mediaQuery.addEventListener("change", handleChange);

        // Cleanup function would be called on unmount
        // We store it on window for cleanup if needed
        (window as any).__themeCleanup = () => mediaQuery.removeEventListener("change", handleChange);
      },
    }),
    {
      name: "maajim-theme",
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({ theme: state.theme }),
    }
  )
);