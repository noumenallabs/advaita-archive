/* ————————————————————————————————————————
   Advaita Archive · Content Loader (server-only)
   Reads the ingested JSON under /content at request time.
   Import this ONLY from server components / route handlers.
———————————————————————————————————————— */

import { promises as fs } from "node:fs";
import path from "node:path";
import type { Block, CatalogEntry } from "./types";

export interface TextContent {
  slug: string;
  blocks: Block[];
}

const CONTENT_DIR = path.join(process.cwd(), "content");

/* ————— Catalogue ————— */

let catalogCache: CatalogEntry[] | null = null;

export async function getCatalog(): Promise<CatalogEntry[]> {
  if (!catalogCache) {
    const raw = await fs.readFile(path.join(CONTENT_DIR, "index.json"), "utf-8");
    catalogCache = JSON.parse(raw) as CatalogEntry[];
  }
  return catalogCache;
}

export async function getEntry(slug: string): Promise<CatalogEntry | undefined> {
  const catalog = await getCatalog();
  return catalog.find((e) => e.slug === slug);
}

/* ————— Text bodies ————— */

const textCache = new Map<string, TextContent | null>();

/** Scraping artefacts we strip at load time (part-nav, short bylines). */
function isCruft(b: Block): boolean {
  if (b.type !== "paragraph") return false;
  const t = b.text.trim();
  if (/^part\s*\d+(?:\s+part\s*\d+)*$/i.test(t)) return true;
  if (t.length < 160 && /(?:translated by|published by)/i.test(t)) return true;
  return false;
}

export async function getTextContent(slug: string): Promise<TextContent | null> {
  if (textCache.has(slug)) return textCache.get(slug) ?? null;
  try {
    const raw = await fs.readFile(path.join(CONTENT_DIR, "texts", `${slug}.json`), "utf-8");
    const parsed = JSON.parse(raw) as { blocks?: Block[] };
    const content: TextContent = {
      slug,
      blocks: (parsed.blocks ?? []).filter((b) => !isCruft(b)),
    };
    textCache.set(slug, content);
    return content;
  } catch {
    textCache.set(slug, null);
    return null;
  }
}

/* ————— Guided path ————— */

/** A curated traditional progression, from primer to paramārtha. */
const GUIDED_SLUGS = [
  "tattva-bodha",
  "atma-bodha",
  "aparokshanubhuti",
  "vivekachudamani",
  "bhagavad-gita-bhashya",
  "brihadaranyaka-upanishad",
];

export async function getGuidedPath(): Promise<CatalogEntry[]> {
  const catalog = await getCatalog();
  return GUIDED_SLUGS.map((slug) => catalog.find((e) => e.slug === slug)).filter(
    (e): e is CatalogEntry => Boolean(e)
  );
}
