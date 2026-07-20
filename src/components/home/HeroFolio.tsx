"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import Link from "next/link";
import { categories, type CatalogEntry } from "@/lib/types";
import { EASE } from "@/lib/motion";
import { DustMotes } from "../DustMotes";

const HEADLINE_A = ["Preserving", "the", "Timeless", "Wisdom", "of"];

const MANUSCRIPT_IMG =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuAUd_7Aa8_UINoZ_m3_9qWfgz2pF48ES3SD6JPrTOdtJycYH1Q46X3ExnpXX6M293vVr6neZ9FqsJ8e287ou9S5qTPZZGp8OQOCX8YKC-kXB8YNsH7o9i-GKIYFICFHm1q4UnQO71sa7B3Nu6rkOX28YBWkLLL9P-ugZe8clZqDkpfIY04SThoZ_VeQXsHDDzYjwgfxLC24sUV8gLgQ0YwaRDPhPA9Ms_64HQd0IVzECewfJJx2sR9-DyiDHjxtRm3_Gy87Sg8kHAE";

export function HeroFolio({ catalog }: { catalog: CatalogEntry[] }) {
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const imgY = useTransform(scrollY, [0, 700], [0, 70]);

  const digitized = catalog.filter((t) => t.available).length;
  const stats = [
    { value: String(catalog.length), dev: "ग्रन्थाः", label: "Texts Catalogued" },
    { value: String(digitized), dev: "अङ्कीकृताः", label: "Digitized" },
    { value: String(categories.length), dev: "धाराः", label: "Streams of Literature" },
    { value: "1200+", dev: "वर्षाणि", label: "Years of Tradition" },
  ];

  const word = {
    hidden: { opacity: 0, y: 34, filter: "blur(8px)" },
    show: { opacity: 1, y: 0, filter: "blur(0px)" },
  };

  return (
    <section className="relative overflow-hidden">
      <DustMotes className="pointer-events-none absolute inset-0 h-full w-full" />

      <div className="mx-auto grid w-full max-w-screen-2xl grid-cols-1 items-center gap-14 px-margin-mobile pb-20 pt-14 md:px-margin-page md:pt-20 lg:grid-cols-12 lg:gap-gutter">
        {/* ——— Left: the proclamation ——— */}
        <div className="relative col-span-1 max-w-text-width lg:col-span-7">
          {/* Devanagari watermark bleeding behind the headline */}
          <div
            className="dev-watermark pointer-events-none absolute -top-16 left-[-14px] select-none font-devanagari text-[150px] leading-none opacity-60 md:-top-24 md:text-[230px]"
            aria-hidden="true"
          >
            अद्वैतम्
          </div>

          {/* Overline */}
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EASE }}
            className="relative mb-7 flex items-center gap-4"
          >
            <span className="h-px w-10 bg-gold" />
            <span className="font-grotesk text-[11px] uppercase tracking-[0.22em] text-gold">
              अद्वैत वेदान्तः · The Non-Dual Tradition
            </span>
          </motion.div>

          {/* Headline — word by word, ink settling onto the folio */}
          <h1 className="relative font-display text-[40px] leading-[1.08] tracking-[-0.02em] text-maroon-deep md:text-display">
            {HEADLINE_A.map((w, i) => (
              <motion.span
                key={w}
                variants={word}
                initial="hidden"
                animate="show"
                transition={{ duration: 0.75, delay: 0.12 + i * 0.09, ease: EASE }}
                className="mr-[0.26em] inline-block"
              >
                {w}
              </motion.span>
            ))}
            <motion.span
              variants={word}
              initial="hidden"
              animate="show"
              transition={{ duration: 0.75, delay: 0.12 + HEADLINE_A.length * 0.09, ease: EASE }}
              className="inline-block italic text-gold"
            >
              Non&#8209;Duality
            </motion.span>
          </h1>

          <motion.p
            initial={reduce ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.75, ease: EASE }}
            className="relative mt-7 max-w-[56ch] text-body-lg text-ink-soft"
          >
            An exhaustively curated digital archive dedicated to the profound texts of Advaita
            Vedānta — anchored in the foundational commentaries of Śrī Ādi Śaṅkarācārya. Centuries
            of meticulous scholastic tradition, digitized for modern contemplation.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.9, ease: EASE }}
            className="relative mt-9 flex flex-wrap items-center gap-4"
          >
            <Link
              href="/catalogue"
              className="group flex items-center gap-2.5 border border-maroon bg-maroon px-7 py-3.5 font-grotesk text-[12px] uppercase tracking-[0.18em] text-canvas transition-all duration-300 hover:shadow-[0_10px_30px_-10px_var(--maroon)]"
            >
              Enter the Archive
              <span className="material-symbols-outlined !text-[17px] transition-transform duration-300 group-hover:translate-x-1">
                arrow_forward
              </span>
            </Link>
            <Link
              href="/read/bhagavad-gita-bhashya"
              className="border border-maroon px-7 py-3.5 font-grotesk text-[12px] uppercase tracking-[0.18em] text-maroon transition-colors duration-300 hover:bg-maroon hover:text-canvas"
            >
              Read a Bhāṣya
            </Link>
          </motion.div>

          {/* Stats */}
          <motion.dl
            initial={reduce ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.05, ease: EASE }}
            className="relative mt-12 flex flex-wrap gap-x-12 gap-y-6 border-t border-gold-line pt-7"
          >
            {stats.map((s) => (
              <div key={s.label} className="flex flex-col">
                <dt className="order-2 font-grotesk text-[10px] uppercase tracking-[0.18em] text-ink-faint">
                  {s.label}
                </dt>
                <dd className="order-1 mb-1 flex items-baseline gap-2">
                  <span className="font-display text-[34px] font-semibold leading-none text-maroon">
                    {s.value}
                  </span>
                  <span className="font-devanagari text-[13px] text-gold">{s.dev}</span>
                </dd>
              </div>
            ))}
          </motion.dl>
        </div>

        {/* ——— Right: the manuscript in a temple arch ——— */}
        <div className="relative col-span-1 lg:col-span-5">
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.35, ease: EASE }}
            className="relative"
          >
            {/* Offset outline arch */}
            <div
              className="absolute -inset-3 translate-x-4 translate-y-4 rounded-t-full border border-gold-line"
              aria-hidden="true"
            />
            {/* Arch frame */}
            <div className="relative h-[420px] overflow-hidden rounded-t-full border border-gold-line md:h-[560px]">
              <motion.div style={{ y: imgY }} className="absolute inset-[-9%]">
                <img
                  src={MANUSCRIPT_IMG}
                  alt="Ancient palm-leaf manuscripts inscribed with Sanskrit, arranged on dark wood"
                  className="h-full w-full animate-breathe object-cover"
                />
              </motion.div>
              <div className="absolute inset-0 bg-gradient-to-t from-canvas/80 via-transparent to-transparent" />
            </div>

            {/* Floating annotation card */}
            <figure className="absolute -bottom-9 -left-2 w-[270px] animate-float-slow border border-gold-line bg-card/95 p-5 shadow-[0_18px_44px_-18px_var(--shadow-ink)] backdrop-blur-sm md:-left-10">
              <p className="font-devanagari text-[15px] leading-relaxed text-maroon">
                “ब्रह्म सत्यं जगन्मिथ्या जीवो ब्रह्मैव नापरः”
              </p>
              <figcaption className="mt-2.5 font-grotesk text-[10px] uppercase tracking-[0.18em] text-ink-faint">
                Vivekachūḍāmaṇi · Verse 20
              </figcaption>
            </figure>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
