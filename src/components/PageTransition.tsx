"use client";

import { motion } from "framer-motion";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { EASE } from "@/lib/motion";

/**
 * Route-change transition: the incoming page fades in with a soft rise and settle.
 *
 * Deliberately avoids `AnimatePresence mode="wait"`. Under the App Router the
 * route payload resolves asynchronously (RSC fetch + loading-boundary swap),
 * so the children can change mid-transition; a wait-mode exit then never
 * signals completion and the outgoing variant gets stuck, freezing the whole
 * page at opacity 0 until a re-navigation or scroll. Keying on the pathname
 * remounts the wrapper on every navigation and plays only the enter animation
 * — the outgoing page unmounts immediately, keeping clicks instant and the
 * transition reliable.
 */
export function PageTransition({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  return (
    <motion.div
      key={pathname}
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: EASE }}
      className="flex flex-grow flex-col"
    >
      {children}
    </motion.div>
  );
}
