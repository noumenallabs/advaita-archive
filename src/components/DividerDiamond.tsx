"use client";

import { motion, useReducedMotion } from "framer-motion";
import { EASE } from "@/lib/motion";

/** Gold hairlines drawn outward from a spinning diamond — the archive's section divider. */
export function DividerDiamond({ className = "" }: { className?: string }) {
  const reduce = useReducedMotion();
  const line = {
    hidden: { scaleX: 0 },
    show: { scaleX: 1 },
  };
  return (
    <div className={`flex items-center gap-4 ${className}`} aria-hidden="true">
      <motion.span
        className="h-px flex-1 origin-right bg-gold-line"
        variants={line}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        transition={{ duration: 1, ease: EASE }}
      />
      <motion.span
        className="block h-2 w-2 shrink-0 bg-maroon"
        initial={reduce ? false : { rotate: 45, scale: 0 }}
        whileInView={{ rotate: 405, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.1, ease: EASE }}
      />
      <motion.span
        className="h-px flex-1 origin-left bg-gold-line"
        variants={line}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        transition={{ duration: 1, ease: EASE, delay: 0.1 }}
      />
    </div>
  );
}
