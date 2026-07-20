import type { Metadata } from "next";
import { CatalogueIndex } from "@/components/catalogue/CatalogueIndex";
import { DividerDiamond } from "@/components/DividerDiamond";
import { Reveal } from "@/components/Reveal";
import { fetchCatalog } from "@/lib/api";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Catalogue",
  description:
    "The complete catalogue of the Advaita Archive — the works of Adi Shankaracharya, the Upanishads, and the Advaita Vedanta texts.",
};

export default async function CataloguePage() {
  const entries = await fetchCatalog();

  return (
    <div className="mx-auto w-full max-w-screen-2xl px-margin-mobile py-16 md:px-margin-page md:py-section-gap">
      {/* Header */}
      <header className="relative mx-auto mb-14 max-w-text-width text-center">
        <div
          className="dev-watermark pointer-events-none absolute -top-20 left-1/2 -translate-x-1/2 select-none whitespace-nowrap font-devanagari text-[120px] leading-none opacity-60 md:text-[170px]"
          aria-hidden="true"
        >
          ग्रन्थसूची
        </div>
        <Reveal className="relative">
          <p className="mb-4 font-grotesk text-[11px] uppercase tracking-[0.22em] text-gold">
            ग्रन्थसूची · The Catalogue
          </p>
          <h1 className="font-display text-display-sm text-maroon-deep md:text-display">
            The Catalogue of Texts
          </h1>
        </Reveal>
        <Reveal delay={0.1} className="relative">
          <p className="mx-auto mt-6 max-w-[58ch] text-body-lg text-ink-soft">
            {entries.length} digitised texts across three streams — the works of Śrī Ādi
            Śaṅkarācārya, the Upaniṣads, and the Advaita Vedānta śāstras that unfold the non-dual
            teaching.
          </p>
        </Reveal>
        <DividerDiamond className="relative mx-auto mt-12 max-w-md" />
      </header>

      <CatalogueIndex entries={entries} />
    </div>
  );
}
