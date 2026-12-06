import type { Metadata, Viewport } from "next";
import { Instrument_Serif, Vazirmatn } from "next/font/google";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import "./globals.css";

const vazirmatn = Vazirmatn({
  subsets: ["arabic", "latin"],
  variable: "--font-vazirmatn",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
  display: "swap",
});

/**
 * Public origin of this site, used as `metadataBase` so canonical / Open Graph
 * URLs resolve absolutely. Must be the public domain (NEXT_PUBLIC_*, no secret).
 */
const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"
).replace(/\/+$/, "");

const SITE_NAME = "ADAGIO";
const SITE_TITLE = "مجله آداجیو | مقالات موسیقی، مد و فرهنگ پاپ";
const SITE_DESCRIPTION =
  "مجله آداجیو؛ مجموعه‌ای از مقالات درباره موسیقی، هنرمندان، فرهنگ پاپ، استایل و داستان پشت محصولات آداجیو.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  // Default for every route; the blog page and each article override it.
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  authors: [{ name: "آداجیو" }],
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    locale: "fa_IR",
    siteName: SITE_NAME,
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fa" dir="rtl">
      <body
        className={`${vazirmatn.variable} ${instrumentSerif.variable} font-sans antialiased`}
      >
        <div className="flex min-h-screen flex-col">
          <SiteHeader />
          <main className="flex-1 bg-background text-foreground">{children}</main>
          <SiteFooter />
        </div>
      </body>
    </html>
  );
}
