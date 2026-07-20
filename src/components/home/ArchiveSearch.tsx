"use client";

import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { useMemo, useState } from "react";
import {
  CATEGORY_SHORT,
  categories,
  levels,
  type CatalogEntry,
  type Category,
  type Level,
} from "@/lib/types";
import { EASE } from "@/lib/motion";
import { Reveal } from "../Reveal";

function Chip({
  label,
  active,
  count,
  onClick,
}: {
  label: string;
  active: boolean;
  count?: number;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={`border px-4 py-1.5 font-grotesk text-[11px] uppercase tracking-[0.14em] transition-all duration-300 ${
        active
          ? "border-maroon bg-maroon text-canvas"
          : "border-gold-line text-ink-soft hover:border-maroon hover:text-maroon"
      }`}
    >
      {label}
      {count !== undefined && (
        <span className={`ml-1.5 ${active ? "text-canvas/70" : "text-ink-faint"}`}>{count}</span>
      )}
    </button>
  );
}

/** Live search + facet filters over the whole archive. */
export function ArchiveSearch({ entries }: { entries: CatalogEntry[] }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<Category | "All">("All");
  const [level, setLevel] = useState<Level | "All">("All");
  const [focused, setFocused] = useState(false);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return entries.filter((t) => {
      if (category !== "All" && t.category !== category) return false;
      if (level !== "All" && t.level !== level) return false;
      if (!q) return true;
      return (
        t.title.toLowerCase().includes(q) ||
        t.dev.includes(query.trim()) ||
        t.author.toLowerCase().includes(q) ||
        t.translator.toLowerCase().includes(q) ||
        t.description.toLowerCase().includes(q)
      );
    });
  }, [entries, query, category, level]);

  const countFor = (c: Category) => entries.filter((t) => t.category === c).length;

  return (
    <section className="mx-auto w-full max-w-screen-2xl px-margin-mobile pb-section-gap md:px-margin-page">
      <div className="mx-auto max-w-4xl">
        <Reveal className="mb-10 text-center">
          <p className="mb-4 font-grotesk text-[11px] uppercase tracking-[0.22em] text-gold">
            अन्वेषणम् · Inquiry
          </p>
          <h2 className="font-display text-display-sm text-maroon-deep md:text-headline">
            Search the Archive
          </h2>
        </Reveal>

        {/* Search field */}
        <Reveal delay={0.08}>
          <div className="relative mb-9">
            <span className="material-symbols-outlined absolute left-1 top-1/2 -translate-y-1/2 !text-[22px] text-ink-faint">
              search
            </span>
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onFocus={() => setFocused(true)}
              onBlur={() => setFocused(false)}
              placeholder="Search for texts, authors, or key concepts…"
              className="w-full border-b border-gold-line bg-transparent py-4 pl-11 pr-4 text-body-lg text-ink outline-none transition-colors duration-300 placeholder:text-ink-faint/60 focus:border-maroon"
            />
            {/* Animated underline */}
            <motion.span
              className="absolute bottom-0 left-0 h-px w-full origin-left bg-gold"
              animate={{ scaleX: focused ? 1 : 0 }}
              transition={{ duration: 0.5, ease: EASE }}
              aria-hidden="true"
            />
          </div>
        </Reveal>

        {/* Facets */}
        <Reveal delay={0.14}>
          <div className="mb-4 flex flex-wrap items-center gap-x-8 gap-y-5">
            <div className="flex flex-col gap-2.5">
              <span className="font-grotesk text-[10px] uppercase tracking-[0.2em] text-ink-faint">
                Stream
              </span>
              <div className="flex flex-wrap gap-2">
                <Chip label="All" active={category === "All"} onClick={() => setCategory("All")} />
                {categories.map((c) => (
                  <Chip
                    key={c}
                    label={CATEGORY_SHORT[c]}
                    count={countFor(c)}
                    active={category === c}
                    onClick={() => setCategory(category === c ? "All" : c)}
                  />
                ))}
              </div>
            </div>
            <div className="flex flex-col gap-2.5">
              <span className="font-grotesk text-[10px] uppercase tracking-[0.2em] text-ink-faint">
                Level
              </span>
              <div className="flex flex-wrap gap-2">
                <Chip label="All" active={level === "All"} onClick={() => setLevel("All")} />
                {levels.map((l) => (
                  <Chip
                    key={l}
                    label={l}
                    active={level === l}
                    onClick={() => setLevel(level === l ? "All" : l)}
                  />
                ))}
              </div>
            </div>
          </div>
        </Reveal>

        {/* Result count */}
        <p className="mb-2 font-grotesk text-[10px] uppercase tracking-[0.2em] text-ink-faint">
          Showing {filtered.length} of {entries.length} texts
        </p>

        {/* Results */}
        <motion.ul layout className="divide-y divide-gold-line/70 border-y border-gold-line">
          <AnimatePresence mode="popLayout" initial={false}>
            {filtered.map((t, i) => (
              <motion.li
                key={t.slug}
                layout
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.4, delay: Math.min(i * 0.03, 0.3), ease: EASE }}
              >
                <Link href={`/read/${t.slug}`} className="group flex items-center gap-5 py-5">
                  <span className="hidden w-10 shrink-0 font-grotesk text-[13px] tracking-widest text-ink-faint/50 transition-colors duration-300 group-hover:text-gold sm:block">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="flex-1">
                    <span className="flex flex-wrap items-baseline gap-x-3">
                      <span className="font-display text-headline-sm text-maroon-deep transition-colors duration-300 group-hover:text-gold">
                        {t.title}
                      </span>
                      <span className="font-devanagari text-[14px] text-gold/90">{t.dev}</span>
                    </span>
                    <span className="mt-1 block font-grotesk text-[10px] uppercase tracking-[0.16em] text-ink-faint">
                      {CATEGORY_SHORT[t.category]} · {t.level} · {t.era}
                      {!t.available && " · awaiting digitization"}
                    </span>
                  </span>
                  <span className="material-symbols-outlined !text-[20px] text-ink-faint transition-all duration-300 group-hover:translate-x-1 group-hover:text-gold">
                    east
                  </span>
                </Link>
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>

        {/* Empty state */}
        {filtered.length === 0 && (
          <div className="py-14 text-center">
            <p className="font-devanagari text-2xl text-gold">न किञ्चित् लब्धम्</p>
            <p className="mt-3 text-body-md text-ink-soft">No texts match this inquiry.</p>
            <button
              onClick={() => {
                setQuery("");
                setCategory("All");
                setLevel("All");
              }}
              className="mt-5 border border-maroon px-5 py-2 font-grotesk text-[11px] uppercase tracking-[0.16em] text-maroon transition-colors duration-300 hover:bg-maroon hover:text-canvas"
            >
              Clear Filters
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
