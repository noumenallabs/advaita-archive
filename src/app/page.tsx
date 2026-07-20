import { ArchiveSearch } from "@/components/home/ArchiveSearch";
import { ColophonStrip } from "@/components/home/ColophonStrip";
import { GuidedPath } from "@/components/home/GuidedPath";
import { HeroFolio } from "@/components/home/HeroFolio";
import { DividerDiamond } from "@/components/DividerDiamond";
import { fetchCatalog, fetchGuidedPath } from "@/lib/api";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [catalog, guided] = await Promise.all([fetchCatalog(), fetchGuidedPath()]);

  return (
    <>
      <HeroFolio catalog={catalog} />
      <ColophonStrip catalog={catalog} />
      <GuidedPath entries={guided} />
      <DividerDiamond className="mx-auto w-full max-w-screen-2xl px-margin-mobile md:px-margin-page" />
      <div className="h-section-gap" aria-hidden="true" />
      <ArchiveSearch entries={catalog} />
    </>
  );
}
