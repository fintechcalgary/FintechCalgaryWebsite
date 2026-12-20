import "./globals.css";
import {
  Plus_Jakarta_Sans,
  Space_Grotesk,
  Syne,
  JetBrains_Mono,
} from "next/font/google";
import ClientSessionProvider from "@/components/providers/ClientSessionProvider";
import { SettingsProvider } from "@/contexts/SettingsContext";
import { Analytics } from "@vercel/analytics/next";
import ChromaticIcons from "@/components/ui/ChromaticIcons";
import GlassLens from "@/components/ui/GlassLens";
import HazeGlowBackground from "@/components/ui/HazeGlowBackground";

/* Slim geometric UI — body, nav, buttons */
const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  weight: ["200", "300", "400", "500", "600", "700", "800"],
  display: "swap",
});

/* Modern tech display — section titles & headlines */
const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

/* Distinctive brand moments — hero & wordmarks */
const syne = Syne({
  subsets: ["latin"],
  variable: "--font-brand",
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

/* Technical accents — labels, issue numbers, code-like UI */
const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata = {
  metadataBase: new URL("https://fintechcalgary.ca"),
  title: {
    default: "FinTech Calgary",
    template: "%s | FinTech Calgary",
  },
  description:
    "Student-run fintech association at the University of Calgary — events, partnerships, and B2B programs.",
  keywords: ["fintech", "calgary", "technology", "finance", "community"],
  authors: [{ name: "FinTech Calgary" }],
  creator: "FinTech Calgary",
  publisher: "FinTech Calgary",
  openGraph: {
    type: "website",
    locale: "en_CA",
    url: "https://fintechcalgary.ca",
    siteName: "FinTech Calgary",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "FinTech Calgary",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@fintechcalgary",
    creator: "@fintechcalgary",
  },
  robots: {
    index: true,
    follow: true,
  },
};

/* viewport-fit=cover is required for content to extend under iOS chrome.
   Do NOT set colorScheme:"dark" — with no readable page bg Safari falls back
   to solid black chrome in dark color-scheme. */
export const viewport = {
  viewportFit: "cover",
  width: "device-width",
  initialScale: 1,
  themeColor: "#000000",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${spaceGrotesk.variable} ${syne.variable} ${jetbrainsMono.variable}`}
    >
      <body
        className={`hazeglow-boot ${plusJakarta.className} text-foreground relative min-h-screen font-sans antialiased`}
      >
        <noscript>
          <style>{`body.hazeglow-boot .site-content{opacity:1!important}`}</style>
        </noscript>
        <ChromaticIcons />
        <GlassLens />
        <HazeGlowBackground />
        {/* Main content wrapper — revealed after first hazeglow frame */}
        <div className="site-content relative z-10 min-h-screen">
          <SettingsProvider>
            <ClientSessionProvider>{children}</ClientSessionProvider>
          </SettingsProvider>
        </div>
        <Analytics />
      </body>
    </html>
  );
}
