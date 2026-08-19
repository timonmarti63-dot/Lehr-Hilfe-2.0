import { useCallback, useEffect, useState } from "react";

const THEME_KEY = "lehrhilfe2-theme-v1";
const FOCUS_KEY = "lehrhilfe2-focus-v1";

export function useTheme() {
  const [theme, setThemeState] = useState(() => {
    try {
      return localStorage.getItem(THEME_KEY) || "system";
    } catch {
      return "system";
    }
  });

  useEffect(() => {
    const root = document.documentElement;
    if (theme === "system") root.removeAttribute("data-theme");
    else root.setAttribute("data-theme", theme);
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch {
      /* ignore */
    }
  }, [theme]);

  const cycle = useCallback(() => {
    setThemeState((t) => (t === "system" ? "light" : t === "light" ? "dark" : "system"));
  }, []);

  return { theme, setTheme: setThemeState, cycleTheme: cycle };
}

export function useFocusMode() {
  const [focus, setFocus] = useState(() => {
    try {
      return localStorage.getItem(FOCUS_KEY) === "1";
    } catch {
      return false;
    }
  });

  useEffect(() => {
    document.body.classList.toggle("focus-mode", focus);
    try {
      localStorage.setItem(FOCUS_KEY, focus ? "1" : "0");
    } catch {
      /* ignore */
    }
  }, [focus]);

  return { focus, toggleFocus: () => setFocus((f) => !f) };
}
