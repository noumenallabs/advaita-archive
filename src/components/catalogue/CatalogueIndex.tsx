"use client";

import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { useMemo, useState } from "react";
import {
  CATEGORY_DEV,
  CATEGORY_LABEL,
  CATEGORY_SHORT,
  categories,
  levels,
  type CatalogEntry,
  type Category,
  type Level,
} from "@/lib/types";
import { EASE } from "@/lib/motion";
import { Reveal } from "../Reveal";

function FacetChip({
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

function IndexEntry({ entry, index }: { entry: CatalogEntry; index: number }) {
  const readable = entry.available;
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 26 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.98 }}
      transition={{ duration: 0.45, delay: Math.min(index * 0.04, 0.3), ease: EASE }}
    >
      <Link
        href={`/read/${entry.slug}`}
        className="group grid grid-cols-[auto_1fr] items-start gap-x-5 gap-y-4 border border-gold-line bg-card p-6 transition-all duration-300 hover:border-gold hover:bg-canvas-hi hover:shadow-[0_16px_44px_-20px_var(--shadow-ink)] md:grid-cols-[72px_1fr_auto] md:gap-x-8 md:p-8"
      >
        {/* Archive number */}
        <span className="pt-1 font-grotesk text-[34px] font-light leading-none tracking-tight text-ink-faint/35 transition-colors duration-300 group-hover:text-gold md:text-[44px]">
          {String(index + 1).padStart(2, "0")}
        </span>

        {/* Body */}
        <span className="flex flex-col">
          <span className="flex flex-wrap items-baseline gap-x-3">
            <span className="font-display text-headline text-maroon-deep transition-colors duration-300 group-hover:text-gold">
              {entry.title}
            </span>
            <span className="font-devanagari text-[16px] text-gold/90">{entry.dev}</span>
          </span>
          <span className="mt-2 font-grotesk text-[10px] uppercase tracking-[0.18em] text-ink-faint">
            {CATEGORY_SHORT[entry.category]} · {entry.level} · {entry.author} · {entry.era}
          </span>
          <span className="mt-3 max-w-[64ch] text-body-md text-ink-soft">{entry.description}</span>
          <span
            className={`mt-4 inline-flex items-center gap-1.5 font-grotesk text-[11px] uppercase tracking-[0.18em] ${
              readable ? "text-gold" : "text-ink-faint"
            }`}
          >
            {readable ? (
              <>
                Read Text
                <span className="material-symbols-outlined !text-[15px] transition-transform duration-300 group-hover:translate-x-1">
                  arrow_right_alt
                </span>
              </>
            ) : (
              <>
                <span className="material-symbols-outlined !text-[14px]">hourglass_empty</span>
                In Digitization
              </>
            )}
          </span>
        </span>

        {/* Arrow disc */}
        <span className="hidden h-11 w-11 items-center justify-center rounded-full border border-gold-line text-ink-soft transition-all duration-300 group-hover:border-maroon group-hover:bg-maroon group-hover:text-canvas md:flex">
          <span className="material-symbols-outlined !text-[20px] transition-transform duration-300 group-hover:translate-x-0.5">
            east
          </span>
        </span>
      </Link>
    </motion.article>
  );
}

function CategorySection({
  category,
  ordinal,
  entries,
}: {
  category: Category;
  ordinal: number;
  entries: CatalogEntry[];
}) {
  return (
    <section>
      {/* Section header */}
      <Reveal>
        <header className="mb-8 flex items-end justify-between gap-6 border-b border-gold-line pb-5">
          <div className="flex items-baseline gap-5">
            <span className="font-display text-[52px] font-light leading-none text-gold/45 md:text-[64px]">
              {String(ordinal).padStart(2, "0")}
            </span>
            <div>
              <p className="font-devanagari text-[17px] text-gold">{CATEGORY_DEV[category]}</p>
              <h2 className="font-display text-headline text-maroon-deep md:text-headline">
                {CATEGORY_LABEL[category]}
              </h2>
            </div>
          </div>
          <span className="shrink-0 pb-1 font-grotesk text-[11px] uppercase tracking-[0.2em] text-ink-faint">
            {entries.length} {entries.length === 1 ? "text" : "texts"}
          </span>
        </header>
      </Reveal>

      <motion.div layout className="flex flex-col gap-4">
        <AnimatePresence mode="popLayout" initial={false}>
          {entries.map((e, i) => (
            <IndexEntry key={e.slug} entry={e} index={i} />
          ))}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}

/** The catalogue index — grouped by the three streams, with search + level facets. */
export function CatalogueIndex({ entries }: { entries: CatalogEntry[] }) {
  const [query, setQuery] = useState("");
  const [level, setLevel] = useState<Level | "All">("All");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return entries.filter((t) => {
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
  }, [entries, query, level]);

  const grouped = useMemo(
    () =>
      categories
        .map((c) => ({ category: c, items: filtered.filter((t) => t.category === c) }))
        .filter((g) => g.items.length > 0),
    [filtered]
  );

  return (
    <div className="mx-auto w-full max-w-5xl">
      {/* Controls */}
      <Reveal>
        <div className="mb-14 flex flex-col gap-7">
          {/* Search */}
          <div className="relative mx-auto w-full max-w-xl">
            <span className="material-symbols-outlined absolute left-1 top-1/2 -translate-y-1/2 !text-[20px] text-ink-faint">
              search
            </span>
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search the catalogue…"
              className="w-full border-b border-gold-line bg-transparent py-3 pl-10 pr-4 text-body-md text-ink outline-none transition-colors duration-300 placeholder:text-ink-faint/60 focus:border-maroon"
            />
          </div>

          {/* Level facets */}
          <div className="flex flex-wrap items-center justify-center gap-2">
            <FacetChip label="All" count={entries.length} active={level === "All"} onClick={() => setLevel("All")} />
            {levels.map((l) => (
              <FacetChip
                key={l}
                label={l}
                count={entries.filter((t) => t.level === l).length}
                active={level === l}
                onClick={() => setLevel(level === l ? "All" : l)}
              />
            ))}
          </div>
        </div>
      </Reveal>

      <p className="mb-8 font-grotesk text-[10px] uppercase tracking-[0.2em] text-ink-faint">
        {filtered.length} {filtered.length === 1 ? "text" : "texts"} in this section
      </p>

      {/* Grouped sections */}
      <div className="flex flex-col gap-20">
        {grouped.map((g, i) => (
          <CategorySection key={g.category} category={g.category} ordinal={i + 1} entries={g.items} />
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="border border-gold-line py-16 text-center">
          <p className="font-devanagari text-2xl text-gold">न किञ्चित् लब्धम्</p>
          <p className="mt-3 text-body-md text-ink-soft">No texts match this selection.</p>
          <button
            onClick={() => {
              setQuery("");
              setLevel("All");
            }}
            className="mt-5 border border-maroon px-5 py-2 font-grotesk text-[11px] uppercase tracking-[0.16em] text-maroon transition-colors duration-300 hover:bg-maroon hover:text-canvas"
          >
            Clear Filters
          </button>
        </div>
      )}
    </div>
  );
}
