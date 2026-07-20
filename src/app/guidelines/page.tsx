import type { Metadata } from "next";
import Link from "next/link";
import { DividerDiamond } from "@/components/DividerDiamond";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Guidelines",
  description:
    "Guidelines for studying the texts of the Advaita Archive — how to read a bhāṣya, a pronunciation primer, the traditional order of study, and archive policy.",
};

const readingSteps = [
  {
    dev: "१",
    title: "Recite the verse aloud",
    text: "Begin with the Devanagari, even haltingly. The sound of the verse is part of its teaching — read it twice before you reach for the translation.",
  },
  {
    dev: "२",
    title: "Trace the transliteration",
    text: "Follow the IAST line by line until each word is secure. Mark the compounds you cannot yet split; they will resolve with repetition.",
  },
  {
    dev: "३",
    title: "Read the translation once, then close it",
    text: "A translation is a finger pointing at the verse, not the verse. Read it, set it down, and return to the Sanskrit to see how much now discloses itself.",
  },
  {
    dev: "४",
    title: "Study the bhāṣya slowly",
    text: "The commentator unpacks what the verse compresses. Read the glosses on each term, then re-read the verse — it will not read the same way twice.",
  },
];

const primer = [
  { dev: "आ", iast: "ā", hint: "long a — as in 'father'" },
  { dev: "ई", iast: "ī", hint: "long i — as in 'machine'" },
  { dev: "ऊ", iast: "ū", hint: "long u — as in 'rule'" },
  { dev: "ए", iast: "e", hint: "always long — as in 'they'" },
  { dev: "ओ", iast: "o", hint: "always long — as in 'go'" },
  { dev: "ं", iast: "ṃ", hint: "anusvāra — nasal resonance" },
  { dev: "ः", iast: "ḥ", hint: "visarga — soft echo of the vowel" },
  { dev: "श", iast: "ś", hint: "palatal — as in 'ship'" },
  { dev: "ष", iast: "ṣ", hint: "retroflex — tongue curled back" },
  { dev: "ण", iast: "ṇ", hint: "retroflex n — tongue curled back" },
  { dev: "ट", iast: "ṭ", hint: "retroflex t — tongue curled back" },
  { dev: "ड", iast: "ḍ", hint: "retroflex d — tongue curled back" },
];

const policies = [
  {
    title: "Reverence before utility",
    text: "These are not merely documents but living instruments of a tradition. They are to be studied, not consumed — with the care one brings to a teacher's words.",
  },
  {
    title: "Non-commercial use",
    text: "The archive is maintained for study and contemplation. Its contents may be quoted and shared for teaching with attribution, never republished for profit.",
  },
  {
    title: "Report what you find",
    text: "No transcription of this scale is free of error. If a diacritic, a verse number, or a rendering seems wrong, write to the institute — every correction is reviewed.",
  },
  {
    title: "Attribution",
    text: "Translations and annotations are the work of the Advaita Vedānta Research Institute. Cite them as you would any scholarly edition.",
  },
];

export default function GuidelinesPage() {
  return (
    <div className="mx-auto w-full max-w-screen-2xl px-margin-mobile py-16 md:px-margin-page md:py-section-gap">
      {/* Header */}
      <header className="relative mx-auto mb-16 max-w-text-width text-center">
        <div
          className="dev-watermark pointer-events-none absolute -top-16 left-1/2 -translate-x-1/2 select-none whitespace-nowrap font-devanagari text-[110px] leading-none opacity-60 md:text-[160px]"
          aria-hidden="true"
        >
          मार्गदर्शिका
        </div>
        <Reveal className="relative">
          <p className="mb-4 font-grotesk text-[11px] uppercase tracking-[0.22em] text-gold">
            मार्गदर्शिका · Guidelines
          </p>
          <h1 className="font-display text-display-sm text-maroon-deep md:text-display">
            Guidelines for the Seeker
          </h1>
        </Reveal>
        <Reveal delay={0.1} className="relative">
          <p className="mx-auto mt-6 max-w-[58ch] text-body-lg text-ink-soft">
            The texts of this archive reward a particular way of reading — slower than a feed,
            closer than a textbook. These guidelines are the tradition's own suggestions for how
            to sit with a śāstra.
          </p>
        </Reveal>
        <DividerDiamond className="relative mx-auto mt-12 max-w-md" />
      </header>

      {/* How to read a bhāṣya */}
      <section className="mx-auto mb-section-gap max-w-4xl">
        <Reveal className="mb-10 text-center">
          <p className="mb-4 font-grotesk text-[11px] uppercase tracking-[0.22em] text-gold">
            अध्ययनक्रमः · Method of Study
          </p>
          <h2 className="font-display text-headline text-maroon-deep">How to Read a Bhāṣya</h2>
        </Reveal>
        <div className="grid gap-x-14 gap-y-10 sm:grid-cols-2">
          {readingSteps.map((s, i) => (
            <Reveal key={s.dev} delay={i * 0.08}>
              <div className="group flex gap-5">
                <span className="flex h-11 w-11 shrink-0 rotate-45 items-center justify-center border border-gold-line transition-colors duration-300 group-hover:border-maroon group-hover:bg-maroon">
                  <span className="-rotate-45 font-devanagari text-[16px] text-maroon transition-colors duration-300 group-hover:text-canvas">
                    {s.dev}
                  </span>
                </span>
                <div>
                  <h3 className="mb-2 font-display text-headline-sm text-maroon-deep">{s.title}</h3>
                  <p className="text-body-md leading-relaxed text-ink-soft">{s.text}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Pronunciation primer */}
      <section className="mx-auto mb-section-gap max-w-4xl">
        <Reveal className="mb-10 text-center">
          <p className="mb-4 font-grotesk text-[11px] uppercase tracking-[0.22em] text-gold">
            उच्चारणम् · Pronunciation
          </p>
          <h2 className="font-display text-headline text-maroon-deep">A Primer of Sounds</h2>
          <p className="mx-auto mt-4 max-w-[52ch] text-body-md text-ink-soft">
            The twelve sounds that carry most of the difference between reading Sanskrit and
            merely looking at it.
          </p>
        </Reveal>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
          {primer.map((p, i) => (
            <Reveal key={p.iast} delay={i * 0.04}>
              <div className="group flex items-center gap-4 border border-gold-line bg-card px-4 py-3.5 transition-all duration-300 hover:border-gold hover:bg-canvas-hi">
                <span className="font-devanagari text-[26px] leading-none text-maroon transition-colors duration-300 group-hover:text-gold">
                  {p.dev}
                </span>
                <span className="flex flex-col">
                  <span className="font-grotesk text-[13px] font-medium tracking-widest text-ink">
                    {p.iast}
                  </span>
                  <span className="text-caption text-ink-faint">{p.hint}</span>
                </span>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Traditional order */}
      <section className="mx-auto mb-section-gap max-w-4xl">
        <Reveal>
          <div className="border border-gold-line bg-card/60 p-8 md:p-12">
            <p className="mb-4 font-grotesk text-[11px] uppercase tracking-[0.22em] text-gold">
              अधिकारः · Readiness
            </p>
            <h2 className="mb-4 font-display text-headline text-maroon-deep">
              The Traditional Order of Study
            </h2>
            <p className="max-w-[64ch] text-body-md leading-relaxed text-ink-soft">
              The tradition does not hand the deepest treatise to the beginner, nor does it
              withhold it from the ready. Begin with the prakaraṇa granthas — the definitional
              texts — move to the Upaniṣads with their commentaries, and only then to the great
              dialectical works. The archive's guided path follows this sequence exactly.
            </p>
            <Link
              href="/"
              className="group mt-7 inline-flex items-center gap-2 border border-maroon bg-maroon px-6 py-3 font-grotesk text-[11px] uppercase tracking-[0.18em] text-canvas transition-all duration-300 hover:bg-transparent hover:text-maroon"
            >
              Follow the Guided Path
              <span className="material-symbols-outlined !text-[16px] transition-transform duration-300 group-hover:translate-x-1">
                arrow_forward
              </span>
            </Link>
          </div>
        </Reveal>
      </section>

      {/* Archive policy */}
      <section className="mx-auto max-w-4xl">
        <Reveal className="mb-10 text-center">
          <p className="mb-4 font-grotesk text-[11px] uppercase tracking-[0.22em] text-gold">
            नियमाः · Policy
          </p>
          <h2 className="font-display text-headline text-maroon-deep">Archive Policy</h2>
        </Reveal>
        <div className="grid gap-x-14 gap-y-9 sm:grid-cols-2">
          {policies.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.07}>
              <div className="group border-l border-gold-line pl-6 transition-colors duration-300 hover:border-gold">
                <h3 className="mb-2 font-display text-headline-sm text-maroon-deep">{p.title}</h3>
                <p className="text-body-md leading-relaxed text-ink-soft">{p.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal delay={0.2} className="mt-14">
          <blockquote className="mx-auto max-w-text-width text-center">
            <p className="font-devanagari text-[22px] leading-relaxed text-maroon">
              “श्रद्धावाँल्लभते ज्ञानम्”
            </p>
            <footer className="mt-3 font-grotesk text-[11px] uppercase tracking-[0.2em] text-ink-faint">
              The one endowed with faith attains knowledge — Bhagavad Gītā 4.39
            </footer>
          </blockquote>
        </Reveal>
      </section>
    </div>
  );
}
