"use client";

import * as React from "react";

const STORAGE_KEY = "theme";

type Theme = "light" | "dark" | "system";

function systemTheme(): "light" | "dark" {
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

function resolveTheme(theme: Theme): "light" | "dark" {
  return theme === "system" ? systemTheme() : theme;
}

function applyClass(resolved: "light" | "dark") {
  const root = document.documentElement;
  root.classList.remove("light", "dark");
  root.classList.add(resolved);
}

type ThemeContextValue = {
  theme?: Theme;
  resolvedTheme?: "light" | "dark";
  setTheme: React.Dispatch<React.SetStateAction<string>>;
};

const ThemeContext = React.createContext<ThemeContextValue>({
  setTheme: () => {},
});

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = React.useState<Theme | undefined>(undefined);
  const [resolvedTheme, setResolvedTheme] = React.useState<
    "light" | "dark" | undefined
  >(undefined);

  React.useEffect(() => {
    let stored: Theme = "system";
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw === "light" || raw === "dark" || raw === "system") stored = raw;
    } catch {
      /* ignore */
    }
    const resolved = resolveTheme(stored);
    setThemeState(stored);
    setResolvedTheme(resolved);
    applyClass(resolved);
  }, []);

  React.useEffect(() => {
    if (theme !== "system") return;
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const onChange = () => {
      const resolved = systemTheme();
      setResolvedTheme(resolved);
      applyClass(resolved);
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, [theme]);

  const setTheme = React.useCallback(
    (value: React.SetStateAction<string>) => {
      setThemeState((prev) => {
        const current = prev ?? "system";
        const next =
          typeof value === "function"
            ? (value as (t: string) => string)(current)
            : value;
        const themeName = (
          next === "light" || next === "dark" || next === "system" ? next : "system"
        ) as Theme;
        const resolved = resolveTheme(themeName);
        try {
          localStorage.setItem(STORAGE_KEY, themeName);
        } catch {
          /* ignore */
        }
        applyClass(resolved);
        setResolvedTheme(resolved);
        return themeName;
      });
    },
    [],
  );

  return (
    <ThemeContext.Provider value={{ theme, resolvedTheme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return React.useContext(ThemeContext);
}