import type { Metadata, Viewport } from "next";
import { Inter, Urbanist } from "next/font/google";
import { Atmosphere } from "@/components/atmosphere";
import { FaqChat } from "@/components/faq-chat";
import { RevealRoot } from "@/components/reveal";
import { SiteFooter } from "@/components/sections";
import { SiteHeader } from "@/components/site-header";
import { themeScript } from "@/components/theme-toggle";
import "./globals.css";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
const urbanist = Urbanist({
  variable: "--font-urbanist",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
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
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f6f3fa" },
    { media: "(prefers-color-scheme: dark)", color: "#07060f" },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning className={`${inter.variable} ${urbanist.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-dvh">
        <RevealRoot />
        <Atmosphere />
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
        <FaqChat />
      </body>
    </html>
  );
}
