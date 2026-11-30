import { useEffect, useState } from "react";

// Same storage key as the other admin pages (e.g. AdminContact)
const KEY = "admin-dark-mode";

export default function useDarkMode() {
  const [darkMode, setDarkMode] = useState(() => {
    try {
      return localStorage.getItem(KEY) === "true";
    } catch {
      return false;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(KEY, String(darkMode));
    } catch {
      /* storage unavailable */
    }
  }, [darkMode]);

  const toggleDarkMode = () => setDarkMode((previous) => !previous);

  return { darkMode, toggleDarkMode };
}
