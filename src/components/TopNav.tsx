"use client";

import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { EASE } from "@/lib/motion";
import { ThemeToggle } from "./ThemeToggle";

const links = [
  { label: "Catalogue", href: "/catalogue" },
  { label: "Research", href: "/research" },
  { label: "Guidelines", href: "/guidelines" },
];

export function TopNav() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  const isActive = (href: string) => href !== "#" && pathname.startsWith(href);

  return (
    <header className="sticky top-0 z-50">
      <nav
        className={`border-b border-gold-line bg-canvas/90 backdrop-blur-sm transition-all duration-500 ${
          scrolled ? "shadow-[0_10px_36px_-16px_var(--shadow-ink)]" : ""
        }`}
      >
        <div
          className={`mx-auto flex w-full max-w-screen-2xl items-center justify-between px-margin-mobile transition-all duration-500 md:px-margin-page ${
            scrolled ? "h-14" : "h-20"
          }`}
        >
          {/* Brand */}
          <Link href="/" className="group flex items-center gap-3.5">
            <span className="flex h-8 w-8 rotate-45 items-center justify-center border border-gold-line transition-colors duration-300 group-hover:border-gold">
              <span className="-rotate-45 font-devanagari text-[15px] leading-none text-maroon">
                ॐ
              </span>
            </span>
            <span className="font-display text-[22px] tracking-tight text-maroon md:text-2xl">
              Advaita Library
            </span>
          </Link>

          {/* Desktop links */}
          <div className="hidden items-center gap-gutter md:flex">
            {links.map((l) => (
              <Link
                key={l.label}
                href={l.href}
                className={`relative pb-1 font-grotesk text-[12px] uppercase tracking-[0.16em] transition-colors duration-300 ${
                  isActive(l.href) ? "text-gold" : "text-ink-soft hover:text-gold"
                }`}
              >
                {l.label}
                {isActive(l.href) && (
                  <motion.span
                    layoutId="nav-underline"
                    className="absolute inset-x-0 bottom-0 h-px bg-gold"
                    transition={{ duration: 0.4, ease: EASE }}
                  />
                )}
              </Link>
            ))}
          </div>

          {/* Actions */}
          <div className="flex items-center gap-3 md:gap-4">
            <ThemeToggle />
            <button className="hidden border border-maroon bg-maroon px-5 py-2 font-grotesk text-[11px] uppercase tracking-[0.16em] text-canvas transition-all duration-300 hover:bg-transparent hover:text-maroon md:block">
              Sign In
            </button>
            <button
              onClick={() => setOpen((v) => !v)}
              aria-label={open ? "Close menu" : "Open menu"}
              className="flex h-10 w-10 items-center justify-center text-maroon md:hidden"
            >
              <span className="material-symbols-outlined">{open ? "close" : "menu"}</span>
            </button>
          </div>
        </div>

        {/* Mobile panel */}
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.4, ease: EASE }}
              className="overflow-hidden border-t border-gold-line bg-canvas md:hidden"
            >
              <div className="flex flex-col gap-1 px-margin-mobile py-5">
                {links.map((l, i) => (
                  <motion.div
                    key={l.label}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.06 * i, duration: 0.35, ease: EASE }}
                  >
                    <Link
                      href={l.href}
                      className={`block py-2.5 font-grotesk text-[13px] uppercase tracking-[0.16em] ${
                        isActive(l.href) ? "text-gold" : "text-ink-soft"
                      }`}
                    >
                      {l.label}
                    </Link>
                  </motion.div>
                ))}
                <button className="mt-3 w-fit border border-maroon bg-maroon px-5 py-2 font-grotesk text-[11px] uppercase tracking-[0.16em] text-canvas">
                  Sign In
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
}
