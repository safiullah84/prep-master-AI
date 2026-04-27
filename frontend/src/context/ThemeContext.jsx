// Theme Context — Dark/Light mode with localStorage persistence
// Uses data-theme attribute instead of .dark class to avoid Tailwind v4 conflicts

import { createContext, useContext, useState, useEffect, useCallback } from "react";

const ThemeContext = createContext();

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) throw new Error("useTheme must be used within ThemeProvider");
  return context;
};

export const ThemeProvider = ({ children }) => {
  const [isDark, setIsDark] = useState(() => {
    const saved = localStorage.getItem("ncm-theme");
    if (saved !== null) return saved === "dark";
    return window.matchMedia("(prefers-color-scheme: dark)").matches;
  });

  // Apply theme to DOM — use both class and data-attribute for full CSS compatibility
  const applyTheme = useCallback((dark) => {
    const root = document.documentElement;

    // Force-remove and force-add to ensure clean state
    if (dark) {
      root.classList.add("dark");
      root.setAttribute("data-theme", "dark");
      root.style.colorScheme = "dark";
    } else {
      root.classList.remove("dark");
      root.setAttribute("data-theme", "light");
      root.style.colorScheme = "light";
    }

    localStorage.setItem("ncm-theme", dark ? "dark" : "light");
  }, []);

  // Apply on mount
  useEffect(() => {
    applyTheme(isDark);
  }, []); // only on mount

  const toggleTheme = useCallback(() => {
    setIsDark((prev) => {
      const next = !prev;
      applyTheme(next);
      return next;
    });
  }, [applyTheme]);

  return (
    <ThemeContext.Provider value={{ isDark, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};
