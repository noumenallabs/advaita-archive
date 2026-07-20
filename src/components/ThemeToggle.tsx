"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";

/** Toggles between "Parchment Folio" (light) and "Midnight Temple" (dark). */
export function ThemeToggle() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    setDark(document.documentElement.classList.contains("dark"));
  }, []);

  const toggle = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    try {
      localStorage.setItem("advaita-theme", next ? "dark" : "light");
    } catch {
      /* private mode — ignore */
    }
  };

  return (
    <button
      onClick={toggle}
      aria-label={dark ? "Switch to parchment (light) theme" : "Switch to midnight (dark) theme"}
      className="flex h-10 w-10 items-center justify-center rounded-full border border-gold-line text-ink-soft transition-colors duration-300 hover:border-gold hover:text-gold"
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={dark ? "moon" : "sun"}
          initial={{ rotate: -90, opacity: 0, scale: 0.5 }}
          animate={{ rotate: 0, opacity: 1, scale: 1 }}
          exit={{ rotate: 90, opacity: 0, scale: 0.5 }}
          transition={{ duration: 0.35 }}
          className="material-symbols-outlined !text-[19px]"
        >
          {dark ? "dark_mode" : "light_mode"}
        </motion.span>
      </AnimatePresence>
    </button>
  );
}
