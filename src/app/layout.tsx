import type { Metadata, Viewport } from "next";
import { Inter, Inter_Tight } from "next/font/google";
import { RevealRoot } from "@/components/reveal";
import { SiteFooter } from "@/components/sections";
import { SiteHeader } from "@/components/site-header";
import "./globals.css";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
const interTight = Inter_Tight({
  variable: "--font-inter-tight",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

export const metadata: Metadata = {
  title: {
    default: "Rookiezz Solutions | Websites, apps and custom software in Chennai",
    template: "%s | Rookiezz Solutions",
  },
  description:
    "Rookiezz Solutions is a design-led digital agency in Chennai building websites, web and mobile apps, CRM and ERP software, and digital marketing for businesses in India and abroad.",
};

export const viewport: Viewport = {
  themeColor: "#07050a",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} ${interTight.variable}`}>
      <body className="min-h-dvh">
        <RevealRoot />
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
