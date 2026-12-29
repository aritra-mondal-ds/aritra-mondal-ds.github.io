import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, Inter, JetBrains_Mono } from "next/font/google";
import { ThemeProvider } from "@/components/theme-provider";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fafbfe" },
    { media: "(prefers-color-scheme: dark)", color: "#0b0d14" },
  ],
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://aritra-mondal-ds.github.io"),
  title: "Aritra Mondal | Data Science, AI & Data Engineering (France)",
  description:
    "Data Scientist with 14 months at Amadeus (Nice) and an Applied MSc in Data Science & AI from DSTI (Summa Cum Laude / First Class). Based in Bayonne–Biarritz Area, France — mobile across France & Europe.",
  keywords: [
    "Data Scientist France",
    "Data Science AI France",
    "Data Engineering Spark Scala",
    "Amadeus Data Scientist",
    "French RAG FastAPI pgvector",
    "SNORT IDS",
    "Aritra Mondal",
  ],
  authors: [{ name: "Aritra Mondal", url: "https://github.com/aritra-mondal-ds" }],
  creator: "Aritra Mondal",
  alternates: {
    canonical: "/",
    languages: {
      "en-FR": "/",
      "fr-FR": "/fr/",
    },
  },
  openGraph: {
    type: "website",
    locale: "en_FR",
    url: "https://aritra-mondal-ds.github.io/",
    title: "Aritra Mondal | Data Science, AI & Data Engineering",
    description:
      "Data Scientist (Amadeus, 14 months) building Spark/Scala pipelines on AWS, hybrid RAG services, and predictive ML models. Based in Bayonne–Biarritz Area, France.",
    siteName: "Aritra Mondal Portfolio",
    images: [
      {
        url: "/og-en.png",
        width: 1200,
        height: 630,
        alt: "Aritra Mondal — Data Science, AI & Data Engineering",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Aritra Mondal | Data Science, AI & Data Engineering",
    description:
      "Data Scientist with Amadeus experience and DSTI Applied MSc (Summa Cum Laude / First Class). Available immediately (no notice period).",
    images: ["/og-en.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakartaSans.variable} ${inter.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <body
        className="min-h-screen font-sans bg-background text-foreground antialiased selection:bg-accent/20 selection:text-accent"
        suppressHydrationWarning
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          {/* Accessibility: Skip to Main Content Link (WCAG 2.4.1) */}
          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-indigo-600 focus:text-white focus:rounded-lg focus:shadow-xl focus:font-semibold text-xs tracking-wide uppercase transition-all"
          >
            Skip to main content / Aller au contenu
          </a>

          <div className="relative min-h-screen flex flex-col bg-grid-pattern">
            {children}
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
