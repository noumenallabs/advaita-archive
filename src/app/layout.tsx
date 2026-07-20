import type { Metadata } from "next";
import { EB_Garamond, Space_Grotesk, Tiro_Devanagari_Sanskrit } from "next/font/google";
import "./globals.css";
import { TopNav } from "@/components/TopNav";
import { Footer } from "@/components/Footer";
import { PageTransition } from "@/components/PageTransition";

const garamond = EB_Garamond({
  variable: "--font-garamond",
  subsets: ["latin", "latin-ext"],
  style: ["normal", "italic"],
  display: "swap",
});

const grotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin", "latin-ext"],
  display: "swap",
});

const tiro = Tiro_Devanagari_Sanskrit({
  variable: "--font-tiro",
  subsets: ["devanagari", "latin", "latin-ext"],
  weight: "400",
  style: ["normal", "italic"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Advaita Archive — A Digital Sanctuary of Non-Duality",
    template: "%s · Advaita Archive",
  },
  description:
    "An exhaustively curated digital archive of Advaita Vedānta — the foundational commentaries of Śrī Ādi Śaṅkarācārya, digitized for modern contemplation.",
};

const themeBootstrap = `
(function () {
  try {
    var stored = localStorage.getItem("advaita-theme");
    var prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    if (stored === "dark" || (!stored && prefersDark)) {
      document.documentElement.classList.add("dark");
    }
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${garamond.variable} ${grotesk.variable} ${tiro.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeBootstrap }} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200&display=block"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen flex flex-col folio-texture">
        <div className="ambient-light" aria-hidden="true" />
        <TopNav />
        <PageTransition>
          <main className="flex-grow relative z-10">{children}</main>
        </PageTransition>
        <Footer />
      </body>
    </html>
  );
}
