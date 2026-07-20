/* ————————————————————————————————————————
   Advaita Archive · API Client (server-only)
   Pages call these helpers which hit the internal
   /api routes. Keeps a single canonical data path:
   Page → API route → content loader → JSON files.
———————————————————————————————————————— */

import { headers } from "next/headers";
import type { Block, CatalogEntry } from "./types";

export interface TextResponse {
  slug: string;
  blocks: Block[];
  entry: CatalogEntry;
}

/** Derive the app's own base URL from the incoming request headers. */
async function baseUrl(): Promise<string> {
  const h = await headers();
  const proto = h.get("x-forwarded-proto") ?? "http";
  const host = h.get("x-forwarded-host") ?? h.get("host") ?? "localhost:3000";
  return `${proto}://${host}`;
}

/* ————— Catalogue ————— */

export async function fetchCatalog(params?: {
  category?: string;
  level?: string;
  q?: string;
}): Promise<CatalogEntry[]> {
  const url = new URL("/api/catalogue", await baseUrl());
  if (params?.category) url.searchParams.set("category", params.category);
  if (params?.level) url.searchParams.set("level", params.level);
  if (params?.q) url.searchParams.set("q", params.q);

  const res = await fetch(url.toString(), { cache: "no-store" });
  if (!res.ok) return [];
  return res.json();
}

export async function fetchEntry(slug: string): Promise<CatalogEntry | undefined> {
  const catalog = await fetchCatalog();
  return catalog.find((e) => e.slug === slug);
}

/* ————— Text content ————— */

export async function fetchText(slug: string): Promise<TextResponse | null> {
  const url = new URL(`/api/texts/${encodeURIComponent(slug)}`, await baseUrl());
  const res = await fetch(url.toString(), { cache: "no-store" });
  if (!res.ok) return null;
  return res.json();
}

/* ————— Guided path ————— */

const GUIDED_SLUGS = [
  "tattva-bodha",
  "atma-bodha",
  "aparokshanubhuti",
  "vivekachudamani",
  "bhagavad-gita-bhashya",
  "brihadaranyaka-upanishad",
];

export async function fetchGuidedPath(): Promise<CatalogEntry[]> {
  const catalog = await fetchCatalog();
  return GUIDED_SLUGS.map((slug) => catalog.find((e) => e.slug === slug)).filter(
    (e): e is CatalogEntry => Boolean(e)
  );
}
