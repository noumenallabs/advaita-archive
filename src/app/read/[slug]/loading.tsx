"use client";

/* Instant feedback shown while a text streams in during navigation. */
export default function ReadLoading() {
  return (
    <div className="flex min-h-[62vh] flex-col items-center justify-center gap-7 px-margin-mobile">
      {/* Breathing Om */}
      <span className="animate-breathe flex h-16 w-16 rotate-45 items-center justify-center border border-gold-line">
        <span className="-rotate-45 font-devanagari text-2xl leading-none text-maroon">ॐ</span>
      </span>

      <div className="flex flex-col items-center gap-3">
        <p className="font-grotesk text-[11px] uppercase tracking-[0.24em] text-gold">
          Unfolding the folio
        </p>
        {/* Shimmering rule */}
        <span className="relative h-px w-40 overflow-hidden bg-gold-line">
          <span className="absolute inset-y-0 w-1/3 animate-[shimmer_1.4s_ease-in-out_infinite] bg-gold" />
        </span>
      </div>

      <style jsx>{`
        @keyframes shimmer {
          0% {
            transform: translateX(-120%);
          }
          100% {
            transform: translateX(320%);
          }
        }
      `}</style>
    </div>
  );
}
