/* ————————————————————————————————————————
   GET /api/texts/[slug]
   Returns the full text content (blocks) for a given slug.
   Response: { slug, blocks, entry }
   404 if the slug is unknown or the text has no body.
———————————————————————————————————————— */

import { NextRequest, NextResponse } from "next/server";
import { getEntry, getTextContent } from "@/lib/content";

export const dynamic = "force-dynamic";

type Params = { params: Promise<{ slug: string }> };

export async function GET(_request: NextRequest, { params }: Params) {
  const { slug } = await params;

  const entry = await getEntry(slug);
  if (!entry) {
    return NextResponse.json({ error: "Not found", slug }, { status: 404 });
  }

  if (!entry.available) {
    return NextResponse.json(
      { error: "Text not yet available", slug, entry },
      { status: 404 }
    );
  }

  const content = await getTextContent(slug);
  if (!content || content.blocks.length === 0) {
    return NextResponse.json(
      { error: "Text body empty or missing", slug, entry },
      { status: 404 }
    );
  }

  return NextResponse.json(
    { slug: content.slug, blocks: content.blocks, entry },
    {
      headers: {
        "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
      },
    }
  );
}
