"use client";

import { motion, useScroll, useSpring } from "framer-motion";
import Link from "next/link";
import { useCallback, useEffect, useMemo, useState } from "react";
import {
  CATEGORY_LABEL,
  splitVerseLead,
  type Block,
  type CatalogEntry,
} from "@/lib/types";
import { EASE } from "@/lib/motion";
import { Reveal } from "../Reveal";

/** Gold reading-progress rail pinned to the very top of the viewport. */
function ProgressRail() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 90, damping: 24 });
  return (
    <motion.div
      style={{ scaleX }}
      className="fixed inset-x-0 top-0 z-[60] h-[2px] origin-left bg-gold"
      aria-hidden="true"
    />
  );
}

/* ————— Block renderers ————— */

function HeadingBlock({ text, id }: { text: string; id: string }) {
  return (
    <h2 id={id} className="mb-8 mt-16 scroll-mt-32 first:mt-0">
      <span className="mb-4 block h-px w-16 bg-gold" aria-hidden="true" />
      <span className="font-display text-headline leading-snug text-maroon-deep">{text}</span>
    </h2>
  );
}

function SpeakerBlock({ text }: { text: string }) {
  return (
    <p className="my-7 text-center font-grotesk text-[11px] uppercase tracking-[0.26em] text-maroon">
      {text}
    </p>
  );
}

/** A numbered line — the number hangs in the margin in gold. */
function VerseLine({ num, text }: { num: string; text: string }) {
  return (
    <div className="grid grid-cols-[3.25rem_1fr] gap-x-4 md:grid-cols-[4.25rem_1fr] md:gap-x-6">
      <span className="pt-1.5 text-right font-grotesk text-[13px] font-medium leading-relaxed tracking-wide text-gold">
        {num}
      </span>
      <p className="text-justify text-body-md leading-loose text-ink">{text}</p>
    </div>
  );
}

function StanzaBlock({ block }: { block: Extract<Block, { type: "stanza" }> }) {
  const hasTranslit = block.translit.length > 0;
  const hasTrans = block.translation.length > 0;
  return (
    <div className="mx-auto my-12 max-w-[42rem]">
      {block.number && (
        <p className="mb-4 text-center font-grotesk text-[12px] tracking-[0.2em] text-gold">
          {block.number}
        </p>
      )}
      {hasTranslit && (
        <div>
          {block.translit.map((line, i) => (
            <p key={i} className="text-center text-body-md italic leading-relaxed text-ink-soft">
              {line}
            </p>
          ))}
        </div>
      )}
      {hasTranslit && hasTrans && (
        <div className="my-5 flex justify-center" aria-hidden="true">
          <div className="relative h-px w-20 bg-gold-line">
            <span className="absolute left-1/2 top-1/2 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rotate-45 bg-maroon" />
          </div>
        </div>
      )}
      {hasTrans && (
        <div>
          {block.translation.map((line, i) => (
            <p key={i} className="text-center text-body-md leading-relaxed text-ink">
              {line}
            </p>
          ))}
        </div>
      )}
    </div>
  );
}

function ParagraphBlock({ text }: { text: string }) {
  const lead = splitVerseLead(text);
  if (lead) {
    return (
      <div className="mb-7">
        <VerseLine num={lead.num} text={lead.rest} />
      </div>
    );
  }
  return <p className="mb-6 text-justify text-body-md leading-loose text-ink">{text}</p>;
}

/** Śaṅkara's bhāṣya prose — set apart from the verse it glosses. */
function CommentaryBlock({ text }: { text: string }) {
  return (
    <div className="mb-6 border-l-2 border-maroon/30 pl-5 md:pl-6">
      <p className="text-justify font-caption text-[1.02rem] leading-relaxed text-ink-soft">
        {text}
      </p>
    </div>
  );
}

function BlockRenderer({ block, index }: { block: Block; index: number }) {
  switch (block.type) {
    case "heading":
      return <HeadingBlock key={index} id={`sec-${index}`} text={block.text} />;
    case "speaker":
      return <SpeakerBlock key={index} text={block.text} />;
    case "verse":
      return (
        <div key={index} className="mb-7">
          <VerseLine num={block.number} text={block.text} />
        </div>
      );
    case "stanza":
      return <StanzaBlock key={index} block={block} />;
    case "paragraph":
      return <ParagraphBlock key={index} text={block.text} />;
    case "commentary":
      return <CommentaryBlock key={index} text={block.text} />;
    default:
      return null;
  }
}

/* ————— Table of contents rail ————— */

interface TocItem {
  id: string;
  text: string;
  index: number;
}

function TocRail({
  toc,
  active,
  onNavigate,
}: {
  toc: TocItem[];
  active: string;
  onNavigate: (item: TocItem) => void;
}) {
  return (
    <div className="sticky top-28 max-h-[calc(100vh-9rem)] overflow-y-auto border-l border-gold-line pl-6 pr-2">
      <p className="mb-4 font-grotesk text-[10px] uppercase tracking-[0.22em] text-ink-faint">
        Contents
      </p>
      <nav className="flex flex-col gap-0.5">
        {toc.map((t) => (
          <a
            key={t.id}
            href={`#${t.id}`}
            onClick={(e) => {
              e.preventDefault();
              onNavigate(t);
            }}
            className={`relative py-1.5 pr-2 text-left font-caption leading-snug transition-colors duration-300 ${
              active === t.id ? "text-maroon" : "text-ink-faint hover:text-maroon"
            }`}
          >
            {active === t.id && (
              <motion.span
                layoutId="toc-active"
                className="absolute -left-6 top-0 h-full w-px bg-maroon"
                transition={{ duration: 0.35, ease: EASE }}
              />
            )}
            {t.text}
          </a>
        ))}
      </nav>
    </div>
  );
}

function InfoRail({ entry }: { entry: CatalogEntry }) {
  return (
    <div className="sticky top-28 border-l border-gold-line pl-6">
      <p className="mb-4 font-grotesk text-[10px] uppercase tracking-[0.22em] text-ink-faint">
        About this text
      </p>
      <dl className="flex flex-col gap-4">
        {[
          ["Author", entry.author],
          ["Translator", entry.translator],
          ["Era", entry.era],
          ["Stream", CATEGORY_LABEL[entry.category]],
        ]
          .filter(([, v]) => v && v !== "—")
          .map(([k, v]) => (
            <div key={k}>
              <dt className="font-grotesk text-[9px] uppercase tracking-[0.2em] text-ink-faint">
                {k}
              </dt>
              <dd className="mt-1 font-caption text-ink-soft">{v}</dd>
            </div>
          ))}
      </dl>
    </div>
  );
}

/* ————— The reader ————— */

/** How many blocks to render per chunk for very long texts. */
const CHUNK = 300;

export function Reader({ entry, blocks }: { entry: CatalogEntry; blocks: Block[] }) {
  const toc = useMemo(
    () =>
      blocks
        .map((b, i) => (b.type === "heading" ? { id: `sec-${i}`, text: b.text, index: i } : null))
        .filter((x): x is TocItem => Boolean(x)),
    [blocks]
  );

  const [active, setActive] = useState<string>("");

  // Progressive rendering keeps very long texts (thousands of blocks) light.
  const [visible, setVisible] = useState(() => Math.min(blocks.length, CHUNK));
  const [pendingScroll, setPendingScroll] = useState<string | null>(null);

  const navigate = useCallback(
    (item: TocItem) => {
      if (item.index >= visible) {
        setVisible(Math.min(blocks.length, item.index + CHUNK));
      }
      setPendingScroll(item.id);
    },
    [blocks.length, visible]
  );

  useEffect(() => {
    if (!pendingScroll) return;
    const el = document.getElementById(pendingScroll);
    if (el) el.scrollIntoView({ behavior: "smooth" });
    setPendingScroll(null);
  }, [pendingScroll, visible]);

  useEffect(() => {
    if (toc.length < 2) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const showing = entries.filter((e) => e.isIntersecting);
        if (showing.length > 0) setActive(showing[0].target.id);
      },
      { rootMargin: "-90px 0px -65% 0px" }
    );
    toc.forEach((t) => {
      const el = document.getElementById(t.id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [toc, visible]);

  return (
    <div className="pb-24 md:pb-0">
      <ProgressRail />

      <div className="mx-auto w-full max-w-screen-2xl px-margin-mobile py-12 md:px-margin-page md:py-section-gap">
        {/* Back link */}
        <Link
          href="/catalogue"
          className="mb-10 inline-flex items-center gap-1.5 font-grotesk text-[11px] uppercase tracking-[0.18em] text-ink-soft transition-colors duration-300 hover:text-gold"
        >
          <span className="material-symbols-outlined !text-[15px]">west</span>
          Back to Catalogue
        </Link>

        {/* Header */}
        <Reveal>
          <header className="mx-auto mb-14 flex max-w-text-width flex-col items-center text-center">
            <div className="mb-6 flex flex-wrap items-center justify-center gap-3">
              <span className="border border-maroon bg-card px-3 py-1 font-grotesk text-[10px] uppercase tracking-[0.18em] text-maroon">
                {CATEGORY_LABEL[entry.category]}
              </span>
              <span className="border border-gold-line px-3 py-1 font-grotesk text-[10px] uppercase tracking-[0.18em] text-ink-soft">
                {entry.level}
              </span>
            </div>
            <h1 className="font-display text-display-sm text-maroon-deep md:text-display">
              {entry.title}
            </h1>
            <p className="mt-3 font-devanagari text-2xl text-gold">{entry.dev}</p>
            <p className="mt-4 font-grotesk text-[11px] uppercase tracking-[0.2em] text-ink-faint">
              {entry.author} · {entry.era}
              {entry.translator && entry.translator !== "—" && <> · tr. {entry.translator}</>}
            </p>
            <p className="mx-auto mt-5 max-w-[56ch] text-body-md text-ink-soft">
              {entry.description}
            </p>
            <div className="mt-10 flex w-full justify-center">
              <div className="relative h-px w-24 bg-gold-line">
                <span className="absolute left-1/2 top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rotate-45 bg-maroon" />
              </div>
            </div>
          </header>
        </Reveal>

        {/* Reading grid */}
        <div className="mx-auto grid max-w-5xl gap-14 xl:grid-cols-[230px_1fr]">
          {/* Rail */}
          <aside className="hidden xl:block">
            {toc.length >= 2 ? (
              <TocRail toc={toc} active={active} onNavigate={navigate} />
            ) : (
              <InfoRail entry={entry} />
            )}
          </aside>

          {/* Text column */}
          <div className="mx-auto w-full max-w-text-width">
            {blocks.slice(0, visible).map((b, i) => (
              <BlockRenderer key={i} block={b} index={i} />
            ))}

            {visible < blocks.length ? (
              <div className="my-14 flex flex-col items-center gap-3 border-t border-gold-line pt-10 text-center">
                <button
                  onClick={() => setVisible((v) => Math.min(blocks.length, v + CHUNK))}
                  className="group inline-flex items-center gap-2 border border-maroon bg-maroon px-7 py-3 font-grotesk text-[11px] uppercase tracking-[0.18em] text-canvas transition-all duration-300 hover:bg-transparent hover:text-maroon"
                >
                  Continue Reading
                  <span className="material-symbols-outlined !text-[16px] transition-transform duration-300 group-hover:translate-y-0.5">
                    south
                  </span>
                </button>
                <p className="font-grotesk text-[10px] uppercase tracking-[0.2em] text-ink-faint">
                  {visible} of {blocks.length} sections shown
                </p>
              </div>
            ) : (
              /* Colophon */
              <div className="mt-16 flex flex-col items-center gap-3 border-t border-gold-line pt-10 text-center">
                <span className="font-devanagari text-xl text-gold">॥ इति ॥</span>
                <p className="font-grotesk text-[10px] uppercase tracking-[0.22em] text-ink-faint">
                  Thus concludes {entry.title}
                </p>
                <Link
                  href="/catalogue"
                  className="group mt-3 inline-flex items-center gap-1.5 font-grotesk text-[11px] uppercase tracking-[0.18em] text-maroon transition-colors duration-300 hover:text-gold"
                >
                  Return to Catalogue
                  <span className="material-symbols-outlined !text-[15px] transition-transform duration-300 group-hover:translate-x-1">
                    east
                  </span>
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
