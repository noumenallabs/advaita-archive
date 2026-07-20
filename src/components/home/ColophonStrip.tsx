import type { CatalogEntry } from "@/lib/types";

/** A slow colophon marquee — the catalogue of texts drifting past like a palm-leaf index. */
export function ColophonStrip({ catalog }: { catalog: CatalogEntry[] }) {
  const items = catalog.map((t) => ({ dev: t.dev, title: t.title }));
  const run = (keyPrefix: string) => (
    <div className="flex shrink-0 items-center" aria-hidden={keyPrefix === "b"}>
      {items.map((item) => (
        <span
          key={`${keyPrefix}-${item.title}`}
          className="flex items-center whitespace-nowrap font-grotesk text-[11px] uppercase tracking-[0.2em] text-ink-faint"
        >
          <span className="font-devanagari text-[13px] normal-case tracking-normal text-gold/80">
            {item.dev}
          </span>
          <span className="mx-5">{item.title}</span>
          <span className="mr-5 text-gold">✦</span>
        </span>
      ))}
    </div>
  );

  return (
    <div className="group relative z-10 overflow-hidden border-y border-gold-line bg-canvas-deep/60 py-4">
      <div className="flex w-max animate-marquee gap-0 group-hover:[animation-play-state:paused]">
        {run("a")}
        {run("b")}
      </div>
      {/* Edge fades */}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-canvas to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-canvas to-transparent" />
    </div>
  );
}
