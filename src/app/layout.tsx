import type { Metadata, Viewport } from "next";
import { Inter, Inter_Tight, Quicksand } from "next/font/google";
import { FaqChat } from "@/components/faq-chat";
import { RevealRoot } from "@/components/reveal";
import { SiteFooter } from "@/components/sections";
import { SiteHeader } from "@/components/site-header";
import { themeScript } from "@/components/theme-toggle";
import { WorkCursorRoot } from "@/components/work-cursor";
import "./globals.css";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
// Display face: a tight grotesk for the big, calm Clay-style headlines (brand taste file, pairing 1).
const interTight = Inter_Tight({
  variable: "--font-display-face",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});
// Rounded face for the Dexiko-inspired sections. Not preloaded while only the home page's lower half uses it.
const quicksand = Quicksand({ variable: "--font-round", subsets: ["latin"], preload: false });

export const metadata: Metadata = {
  title: {
    default: "Rookiezz Solutions: Ignite the Growth | Websites, apps and software in Chennai",
    template: "%s | Rookiezz Solutions",
  },
  description:
    "Ignite the Growth with Rookiezz Solutions, a digital agency in Chennai building websites, web and mobile apps, CRM and ERP software, and digital marketing for businesses in India and abroad.",
  openGraph: {
    siteName: "Rookiezz Solutions",
    title: "Rookiezz Solutions: Ignite the Growth",
    description:
      "Websites, web and mobile apps, CRM and ERP software, and digital marketing, built by one senior team in Chennai.",
    type: "website",
    locale: "en_IN",
  },
  twitter: {
    card: "summary",
    title: "Rookiezz Solutions: Ignite the Growth",
    description:
      "Websites, web and mobile apps, CRM and ERP software, and digital marketing, built by one senior team in Chennai.",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f6f3fa" },
    { media: "(prefers-color-scheme: dark)", color: "#0c0516" },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning className={`${inter.variable} ${interTight.variable} ${quicksand.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-dvh">
        <RevealRoot />
        <WorkCursorRoot />
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
        <FaqChat />
      </body>
    </html>
  );
}
