/* ————————————————————————————————————————
   GET /api/catalogue
   Returns the full catalogue of texts.
   Query params:
     ?category=shankara|upanishad|vedanta  — filter by category
     ?level=Beginner|Intermediate|Advanced — filter by level
     ?q=<search>                           — title/description search
———————————————————————————————————————— */

import { NextRequest, NextResponse } from "next/server";
import { getCatalog } from "@/lib/content";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const category = searchParams.get("category");
  const level = searchParams.get("level");
  const q = searchParams.get("q")?.toLowerCase();

  let entries = await getCatalog();

  if (category) {
    entries = entries.filter((e) => e.category === category);
  }
  if (level) {
    entries = entries.filter((e) => e.level === level);
  }
  if (q) {
    entries = entries.filter(
      (e) =>
        e.title.toLowerCase().includes(q) ||
        e.description.toLowerCase().includes(q) ||
        e.slug.includes(q)
    );
  }

  return NextResponse.json(entries, {
    headers: { "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400" },
  });
}
