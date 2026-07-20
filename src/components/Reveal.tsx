"use client";

import { motion, useInView, useReducedMotion } from "framer-motion";
import { useRef, type ReactNode } from "react";
import { EASE } from "@/lib/motion";

interface RevealProps {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}

/**
 * Scroll-triggered reveal: fade + rise with a soft blur settle.
 *
 * Driven by the `useInView` hook feeding an explicit `animate` target rather
 * than the `whileInView` prop. `whileInView` can miss its initial in-view
 * detection when a route mounts mid client-side navigation (inside the
 * AnimatePresence page transition), leaving above-the-fold content invisible
 * until the user scrolls. Routing the intersection state through React state
 * guarantees the initial reveal fires reliably on every navigation.
 */
export function Reveal({ children, delay = 0, y = 28, className }: RevealProps) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const shown = inView || reduce;

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={reduce ? false : { opacity: 0, y, filter: "blur(6px)" }}
      animate={shown ? { opacity: 1, y: 0, filter: "blur(0px)" } : undefined}
      transition={{ duration: 0.8, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}
