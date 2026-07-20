import Link from "next/link";

const footerLinks = [
  "Institutional Information",
  "Research Guidelines",
  "Archive Policy",
  "Terms of Service",
];

export function Footer() {
  return (
    <footer className="relative z-10 overflow-hidden border-t border-gold-line bg-canvas-deep">
      {/* Monumental Devanagari watermark */}
      <div
        className="dev-watermark pointer-events-none absolute -right-6 -top-14 select-none font-devanagari text-[170px] leading-none opacity-70 md:text-[230px]"
        aria-hidden="true"
      >
        अद्वैतम्
      </div>

      <div className="relative mx-auto flex w-full max-w-screen-2xl flex-col gap-12 px-margin-mobile py-16 md:flex-row md:items-end md:justify-between md:px-margin-page md:py-20">
        <div className="flex max-w-sm flex-col gap-4">
          <div className="flex items-center gap-3.5">
            <span className="flex h-8 w-8 rotate-45 items-center justify-center border border-gold-line">
              <span className="-rotate-45 font-devanagari text-[15px] leading-none text-maroon">
                ॐ
              </span>
            </span>
            <span className="font-display text-[22px] tracking-tight text-maroon">
              Advaita Library
            </span>
          </div>
          <p className="font-grotesk text-[12px] leading-relaxed tracking-wide text-ink-faint">
            © 2024 Advaita Vedānta Research Institute · All rights reserved
          </p>
          <p className="font-devanagari text-caption text-gold">
            ॥ सत्यं ज्ञानम् अनन्तं ब्रह्म ॥
          </p>
        </div>

        <nav className="flex flex-col gap-3 md:items-end">
          {footerLinks.map((l) => (
            <Link
              key={l}
              href="#"
              className="w-fit font-grotesk text-[12px] uppercase tracking-[0.14em] text-ink-soft transition-colors duration-300 hover:text-gold"
            >
              {l}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  );
}
