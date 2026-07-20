/* ————————————————————————————————————————
   Advaita Archive · Shared types & constants
   Client-safe — no Node built-ins here.
———————————————————————————————————————— */

export type Category = "shankara" | "upanishad" | "vedanta";

export type Level = "Beginner" | "Intermediate" | "Advanced";

/** A single parsed unit of a digitised text. */
export type Block =
  | { type: "heading"; text: string }
  | { type: "verse"; number: string; text: string }
  | {
      type: "stanza";
      number: string | null;
      translit: string[];
      translation: string[];
    }
  | { type: "speaker"; text: string }
  | { type: "paragraph"; text: string }
  | { type: "commentary"; text: string };

/** One row of content/index.json — the catalogue. */
export interface CatalogEntry {
  slug: string;
  title: string;
  dev: string;
  category: Category;
  level: Level;
  author: string;
  translator: string;
  era: string;
  description: string;
  available: boolean;
  parts: number;
  blockCount: number;
}

export const CATEGORY_LABEL: Record<Category, string> = {
  shankara: "Works of Adi Shankaracharya",
  upanishad: "Upanishads",
  vedanta: "Advaita Vedanta Texts",
};

export const CATEGORY_SHORT: Record<Category, string> = {
  shankara: "Śaṅkara",
  upanishad: "Upaniṣads",
  vedanta: "Vedānta",
};

export const CATEGORY_DEV: Record<Category, string> = {
  shankara: "शङ्करग्रन्थाः",
  upanishad: "उपनिषदः",
  vedanta: "अद्वैतवेदान्तः",
};

export const categories: Category[] = ["shankara", "upanishad", "vedanta"];

export const levels: Level[] = ["Beginner", "Intermediate", "Advanced"];

const DEV_DIGITS = ["०", "१", "२", "३", "४", "५", "६", "७", "८", "९"];

/** Convert a number (or numeric string) to Devanagari numerals — e.g. 11 → ११ */
export function toDevanagari(n: number | string): string {
  return String(n)
    .split("")
    .map((d) => DEV_DIGITS[Number(d)] ?? d)
    .join("");
}

/**
 * Many prose blocks carry an embedded verse number at the start, e.g.
 * "2. For all beings…" or "1 . Who am I?". Split it out so the reader can
 * hang the number in the margin. Returns null when there is no lead number.
 */
const VERSE_LEAD = /^(\d{1,3}(?:\.\d{1,3})?)[\s.)]+(?=[A-Z"'(])/;

export function splitVerseLead(text: string): { num: string; rest: string } | null {
  const m = text.match(VERSE_LEAD);
  if (!m) return null;
  return { num: m[1], rest: text.slice(m[0].length) };
}
