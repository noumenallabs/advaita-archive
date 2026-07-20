"use client";

import { motion, useScroll, useSpring } from "framer-motion";
import Link from "next/link";
import { useRef } from "react";
import { CATEGORY_SHORT, toDevanagari, type CatalogEntry } from "@/lib/types";
import { Reveal } from "../Reveal";

function TimelineStep({ entry, index }: { entry: CatalogEntry; index: number }) {
  const readable = entry.available;
  return (
    <div className="relative pl-10 md:pl-14">
      {/* Node with Devanagari numeral */}
      <Reveal delay={index * 0.05} className="absolute left-0 top-0 -translate-x-1/2">
        <span
          className={`flex h-10 w-10 items-center justify-center rounded-full border font-devanagari text-[15px] transition-colors duration-300 ${
            index === 0
              ? "border-maroon bg-maroon text-canvas"
              : "border-gold-line bg-canvas text-maroon hover:border-maroon"
          }`}
        >
          {toDevanagari(index + 1)}
        </span>
      </Reveal>

      <Reveal delay={index * 0.05 + 0.08}>
        <div className="group rounded-sm border border-transparent p-5 transition-colors duration-300 hover:border-gold-line hover:bg-card/70 md:p-6">
          <div className="mb-3 flex flex-wrap items-center gap-3">
            <span className="border border-maroon px-2.5 py-1 font-grotesk text-[10px] uppercase tracking-[0.16em] text-maroon">
              {CATEGORY_SHORT[entry.category]}
            </span>
            <span className="font-grotesk text-[10px] uppercase tracking-[0.16em] text-ink-faint">
              {entry.era}
            </span>
          </div>
          <h3 className="flex flex-wrap items-baseline gap-x-3 font-display text-headline-sm text-maroon-deep">
            {entry.title}
            <span className="font-devanagari text-[15px] font-normal text-gold">{entry.dev}</span>
          </h3>
          <p className="mt-2 max-w-[62ch] text-body-md text-ink-soft">{entry.description}</p>
          {readable ? (
            <Link
              href={`/read/${entry.slug}`}
              className="mt-4 inline-flex items-center gap-1.5 font-grotesk text-[11px] uppercase tracking-[0.18em] text-gold transition-colors duration-300 hover:text-maroon"
            >
              Read Text
              <span className="material-symbols-outlined !text-[15px] transition-transform duration-300 group-hover:translate-x-1">
                east
              </span>
            </Link>
          ) : (
            <span className="mt-4 inline-flex items-center gap-1.5 font-grotesk text-[11px] uppercase tracking-[0.18em] text-ink-faint">
              <span className="material-symbols-outlined !text-[14px]">hourglass_empty</span>
              In Digitization
            </span>
          )}
        </div>
      </Reveal>
    </div>
  );
}

/** The prescribed study sequence — a gold thread drawn down the folio as you scroll. */
export function GuidedPath({ entries }: { entries: CatalogEntry[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 78%", "end 55%"],
  });
  const scaleY = useSpring(scrollYProgress, { stiffness: 55, damping: 18 });

  return (
    <section className="mx-auto w-full max-w-screen-2xl px-margin-mobile py-section-gap md:px-margin-page">
      <div className="mx-auto mb-14 max-w-text-width text-center">
        <Reveal>
          <p className="mb-4 font-grotesk text-[11px] uppercase tracking-[0.22em] text-gold">
            मार्गः · The Prescribed Path
          </p>
          <h2 className="font-display text-display-sm text-maroon-deep md:text-headline">
            A Guided Path of Inquiry
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="mx-auto mt-5 max-w-[58ch] text-body-md text-ink-soft">
            For the sincere seeker, the tradition prescribes a structured progression of texts.
            Begin with foundational definitions and graduate to the profound treatises.
          </p>
        </Reveal>
      </div>

      <div ref={ref} className="relative mx-auto max-w-3xl py-2 pl-4 md:pl-8">
        {/* The gold thread — draws itself with scroll */}
        <motion.div
          style={{ scaleY }}
          className="absolute bottom-0 left-4 top-0 w-px origin-top bg-gradient-to-b from-gold via-gold-line to-gold-line md:left-8"
          aria-hidden="true"
        />
        <div className="space-y-10">
          {entries.map((t, i) => (
            <TimelineStep key={t.slug} entry={t} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
