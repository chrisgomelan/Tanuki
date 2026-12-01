import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Playfair_Display } from "next/font/google";
import Navbar from "@/components/Navbar";
import MobileBottomNav from "@/components/MobileBottomNav";
import ScrollToTop from "@/components/ScrollToTop";
import { TanukiLogo } from "@/components/Icons";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Tanuki — Midnight Cinema & Archive",
  description:
    "Watch curated cinema with zero ads, multiple high-speed streaming reels, and instant timestamp savepoints. No account required.",
  icons: {
    icon: [{ url: "/icon.svg", type: "image/svg+xml" }],
    apple: "/icon.svg",
  },
};

export const viewport: Viewport = {
  themeColor: "#040011",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${playfair.variable} ${jetbrainsMono.variable}`}
    >
      <body className="relative flex min-h-screen flex-col bg-[#040011] text-[#f2ede4] antialiased selection:bg-[#ba0101] selection:text-[#f2ede4]">
        {/* Subtle 35mm Film Grain */}
        <div
          aria-hidden="true"
          className="wkw-film-grain pointer-events-none fixed inset-0 z-50"
        />

        <Navbar />
        <main className="relative z-10 flex-1 pb-16 sm:pb-0">{children}</main>
        <MobileBottomNav />
        <ScrollToTop />

        {/* Global Editorial Footer */}
        <footer className="relative z-10 mt-12 sm:mt-16 border-t border-white/10 bg-[#040011] py-8 pb-[calc(5rem+env(safe-area-inset-bottom,0px))] sm:pb-8 text-center sm:text-left text-xs text-white/50">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="flex h-7 w-7 items-center justify-center rounded-md bg-[#ba0101] text-[#e99d25] shrink-0">
                <TanukiLogo className="size-4" />
              </div>
              <div className="flex items-baseline gap-2">
                <span className="font-serif italic text-base font-bold text-[#f2ede4] tracking-wide">
                  Tanuki
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#add794]/80">
                  Midnight Cinema
                </span>
              </div>
            </div>
            <p className="font-mono text-[11px] text-white/40 max-w-md text-center sm:text-right leading-relaxed">
              Tanuki does not host any media files on its servers. All content is provided by non-affiliated third parties.
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
