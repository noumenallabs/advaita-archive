import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ComingSoonFolio } from "@/components/reading/ComingSoonFolio";
import { Reader } from "@/components/reading/Reader";
import { getEntry, getTextContent } from "@/lib/content";

export const dynamic = "force-dynamic";

type RouteParams = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: RouteParams): Promise<Metadata> {
  const { slug } = await params;
  const entry = await getEntry(slug);
  if (!entry) return {};
  return {
    title: entry.title,
    description: entry.description,
  };
}

export default async function ReadPage({ params }: RouteParams) {
  const { slug } = await params;
  const entry = await getEntry(slug);
  if (!entry) notFound();

  if (!entry.available) {
    return <ComingSoonFolio entry={entry} />;
  }

  const content = await getTextContent(slug);
  if (!content || content.blocks.length === 0) {
    return <ComingSoonFolio entry={entry} />;
  }

  return <Reader entry={entry} blocks={content.blocks} />;
}
