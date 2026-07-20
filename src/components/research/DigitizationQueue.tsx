"use client";

import { motion, useReducedMotion } from "framer-motion";
import { EASE } from "@/lib/motion";

const queue = [
  { title: "Brahma Sutra Bhashyam", dev: "ब्रह्मसूत्रभाष्यम्", progress: 41, note: "Adhyāya 2 in review" },
  { title: "Principal Upanishads", dev: "मुख्योपनिषदः", progress: 63, note: "6 of 10 with bhāṣya" },
  { title: "Brihadaranyaka Upanishad Bhashyam", dev: "बृहदारण्यकभाष्यम्", progress: 18, note: "Transcription underway" },
  { title: "Upadesa Sahasri", dev: "उपदेशसाहस्री", progress: 27, note: "Metrical portion keyed" },
  { title: "Ashtavakra Gita", dev: "अष्टावक्रगीता", progress: 52, note: "Chapter 9 of 20" },
];

/** The digitization queue — gold bars filling as the archive grows. */
export function DigitizationQueue() {
  const reduce = useReducedMotion();
  return (
    <div className="flex flex-col gap-7">
      {queue.map((item, i) => (
        <div key={item.title} className="group">
          <div className="mb-2.5 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
            <span className="flex flex-wrap items-baseline gap-x-3">
              <span className="font-display text-headline-sm text-maroon-deep transition-colors duration-300 group-hover:text-gold">
                {item.title}
              </span>
              <span className="font-devanagari text-[14px] text-gold/90">{item.dev}</span>
            </span>
            <span className="font-grotesk text-[10px] uppercase tracking-[0.18em] text-ink-faint">
              {item.note}
            </span>
          </div>
          <div className="flex items-center gap-4">
            <div className="h-[3px] flex-1 bg-gold-line/50">
              <motion.div
                className="h-full origin-left bg-gradient-to-r from-maroon to-gold"
                initial={reduce ? false : { scaleX: 0 }}
                whileInView={{ scaleX: item.progress / 100 }}
                viewport={{ once: true }}
                transition={{ duration: 1.2, delay: 0.15 + i * 0.1, ease: EASE }}
              />
            </div>
            <span className="w-10 text-right font-grotesk text-[12px] tracking-widest text-gold">
              {item.progress}%
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}
