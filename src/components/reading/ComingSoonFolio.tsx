import Link from "next/link";
import { CATEGORY_LABEL, type CatalogEntry } from "@/lib/types";
import { Reveal } from "../Reveal";

/** Folio shown for texts whose manuscripts are not yet digitized. */
export function ComingSoonFolio({ entry }: { entry: CatalogEntry }) {
  return (
    <div className="mx-auto w-full max-w-screen-2xl px-margin-mobile py-16 md:px-margin-page md:py-section-gap">
      <Link
        href="/catalogue"
        className="mb-10 inline-flex items-center gap-1.5 font-grotesk text-[11px] uppercase tracking-[0.18em] text-ink-soft transition-colors duration-300 hover:text-gold"
      >
        <span className="material-symbols-outlined !text-[15px]">west</span>
        Back to Catalogue
      </Link>

      <Reveal className="mx-auto max-w-text-width">
        <div className="relative border border-gold-line p-3">
          <div className="flex flex-col items-center border border-gold-line px-8 py-16 text-center md:py-20">
            <span className="mb-8 flex h-12 w-12 rotate-45 items-center justify-center border border-gold-line">
              <span className="-rotate-45 font-devanagari text-xl text-maroon">ॐ</span>
            </span>
            <p className="font-grotesk text-[11px] uppercase tracking-[0.22em] text-gold">
              {CATEGORY_LABEL[entry.category]} · {entry.level}
            </p>
            <h1 className="mt-4 font-display text-display-sm text-maroon-deep md:text-display">
              {entry.title}
            </h1>
            <p className="mt-3 font-devanagari text-2xl text-gold">{entry.dev}</p>
            <p className="mt-4 font-grotesk text-[11px] uppercase tracking-[0.2em] text-ink-faint">
              {entry.author} · {entry.era}
            </p>
            <p className="mx-auto mt-7 max-w-[52ch] text-body-md text-ink-soft">
              {entry.description}
            </p>
            <div className="my-9 flex items-center gap-4" aria-hidden="true">
              <span className="h-px w-16 bg-gold-line" />
              <span className="h-2 w-2 rotate-45 bg-maroon" />
              <span className="h-px w-16 bg-gold-line" />
            </div>
            <p className="font-devanagari text-xl text-maroon">अप्राप्तम्</p>
            <p className="mt-2 font-grotesk text-[11px] uppercase tracking-[0.2em] text-ink-faint">
              This manuscript is awaiting digitization
            </p>
            <Link
              href="/read/bhagavad-gita-bhashya"
              className="group mt-9 inline-flex items-center gap-2 border border-maroon bg-maroon px-6 py-3 font-grotesk text-[11px] uppercase tracking-[0.18em] text-canvas transition-all duration-300 hover:bg-transparent hover:text-maroon"
            >
              Read a Digitized Bhāṣya
              <span className="material-symbols-outlined !text-[16px] transition-transform duration-300 group-hover:translate-x-1">
                arrow_forward
              </span>
            </Link>
          </div>
        </div>
      </Reveal>
    </div>
  );
}
