import type { Metadata } from "next";
import { DividerDiamond } from "@/components/DividerDiamond";
import { Reveal } from "@/components/Reveal";
import { DigitizationQueue } from "@/components/research/DigitizationQueue";

export const metadata: Metadata = {
  title: "Research",
  description:
    "The digitization methodology of the Advaita Archive — manuscript sourcing, IAST transliteration, translation policy, and the current digitization queue.",
};

const methodology = [
  {
    num: "01",
    dev: "हस्तलिखितम्",
    title: "Manuscript Sourcing",
    text: "Every text enters the archive from a verified recension — critical editions where they exist, early printed editions otherwise. Variant readings that materially affect meaning are recorded in the textual notes rather than silently resolved.",
  },
  {
    num: "02",
    dev: "लिप्यन्तरम्",
    title: "IAST Transliteration",
    text: "The Devanagari is transliterated line by line in the International Alphabet of Sanskrit Transliteration, preserving vowel length, retroflexion, and anusvāra exactly — so the reader who cannot yet read the script can still recite it faithfully.",
  },
  {
    num: "03",
    dev: "भाष्यसहितम्",
    title: "Translation & Bhāṣya Pairing",
    text: "Verses are never presented bare. Each carries a working translation followed by the commentator's own unfolding of it, with technical terms — ātman, mithyā, adhyāsa — glossed at first occurrence and held to a single rendering throughout the text.",
  },
  {
    num: "04",
    dev: "समीक्षा",
    title: "Scholarly Review",
    text: "Before a text is marked complete, it is read against the printed edition by a second pair of eyes: the Devanagari verified character by character, the translation checked for drift, and the commentary for fidelity of voice.",
  },
];

export default function ResearchPage() {
  return (
    <div className="mx-auto w-full max-w-screen-2xl px-margin-mobile py-16 md:px-margin-page md:py-section-gap">
      {/* Header */}
      <header className="relative mx-auto mb-16 max-w-text-width text-center">
        <div
          className="dev-watermark pointer-events-none absolute -top-16 left-1/2 -translate-x-1/2 select-none whitespace-nowrap font-devanagari text-[110px] leading-none opacity-60 md:text-[160px]"
          aria-hidden="true"
        >
          अनुसन्धानम्
        </div>
        <Reveal className="relative">
          <p className="mb-4 font-grotesk text-[11px] uppercase tracking-[0.22em] text-gold">
            अनुसन्धानम् · Research
          </p>
          <h1 className="font-display text-display-sm text-maroon-deep md:text-display">
            The Method Behind the Archive
          </h1>
        </Reveal>
        <Reveal delay={0.1} className="relative">
          <p className="mx-auto mt-6 max-w-[58ch] text-body-lg text-ink-soft">
            A digital archive is only as trustworthy as its method. These are the four disciplines
            every text in this library passes through before it reaches your screen.
          </p>
        </Reveal>
        <DividerDiamond className="relative mx-auto mt-12 max-w-md" />
      </header>

      {/* Methodology — offset folio grid */}
      <section className="mx-auto mb-section-gap max-w-5xl">
        <Reveal className="mb-10">
          <h2 className="font-display text-headline text-maroon-deep">Digitization Methodology</h2>
        </Reveal>
        <div className="grid gap-x-16 gap-y-12 md:grid-cols-2">
          {methodology.map((m, i) => (
            <Reveal key={m.num} delay={i * 0.08} className={i % 2 === 1 ? "md:translate-y-10" : ""}>
              <div className="group border-l border-gold-line pl-6 transition-colors duration-300 hover:border-gold md:pl-8">
                <div className="mb-3 flex items-baseline gap-4">
                  <span className="font-grotesk text-[40px] font-light leading-none text-ink-faint/35 transition-colors duration-300 group-hover:text-gold">
                    {m.num}
                  </span>
                  <span className="font-devanagari text-[15px] text-gold/90">{m.dev}</span>
                </div>
                <h3 className="mb-2.5 font-display text-headline-sm text-maroon-deep">{m.title}</h3>
                <p className="max-w-[52ch] text-body-md leading-relaxed text-ink-soft">{m.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Citation */}
      <section className="mx-auto mb-section-gap max-w-5xl">
        <div className="grid gap-12 md:grid-cols-[1fr_1.2fr] md:items-center">
          <Reveal>
            <p className="mb-4 font-grotesk text-[11px] uppercase tracking-[0.22em] text-gold">
              उद्धरणम् · Citation
            </p>
            <h2 className="font-display text-headline text-maroon-deep">Citing the Archive</h2>
            <p className="mt-4 max-w-[48ch] text-body-md leading-relaxed text-ink-soft">
              Every text carries a stable address in the archive. Cite the work by its traditional
              name, the verse number, and its persistent path — the archive guarantees the path
              will not move beneath your footnote.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="border border-gold-line bg-card p-7">
              <p className="font-grotesk text-[10px] uppercase tracking-[0.2em] text-ink-faint">
                Example · MLA-adjacent
              </p>
              <p className="mt-4 text-body-md leading-relaxed text-ink">
                Śaṅkarācārya, Ādi. <em>Bhagavad Gītā Bhāṣya</em>. Translated and annotated by the
                Advaita Vedānta Research Institute, Advaita Archive,
              </p>
              <p className="mt-1 border-l-2 border-gold pl-4 font-grotesk text-[13px] tracking-wide text-gold">
                advaita-archive.org/read/bhagavad-gita-bhashya · 2.11
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Digitization queue */}
      <section className="mx-auto max-w-5xl">
        <Reveal className="mb-4">
          <p className="mb-4 font-grotesk text-[11px] uppercase tracking-[0.22em] text-gold">
            कार्यप्रगतिः · In Progress
          </p>
          <h2 className="font-display text-headline text-maroon-deep">The Digitization Queue</h2>
          <p className="mt-4 max-w-[58ch] text-body-md leading-relaxed text-ink-soft">
            The archive grows text by text. These are the works currently under transcription,
            translation, or review — and how far each has travelled.
          </p>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="border border-gold-line bg-card/60 p-7 md:p-10">
            <DigitizationQueue />
          </div>
        </Reveal>
        <Reveal delay={0.15} className="mt-10">
          <blockquote className="mx-auto max-w-text-width text-center">
            <p className="font-devanagari text-[22px] leading-relaxed text-maroon">
              “शास्त्रं प्रमाणं न तु लोकोऽनुमेयः”
            </p>
            <footer className="mt-3 font-grotesk text-[11px] uppercase tracking-[0.2em] text-ink-faint">
              The scripture is the authority — not opinion, not conjecture
            </footer>
          </blockquote>
        </Reveal>
      </section>
    </div>
  );
}
