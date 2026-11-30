import type { Metadata, Viewport } from "next";
import { Inter, Inter_Tight } from "next/font/google";
import { RevealRoot } from "@/components/reveal";
import "./globals.css";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
const interTight = Inter_Tight({
  variable: "--font-inter-tight",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Rookiezz Solutions | Odoo partner, web and app development in Chennai",
  description:
    "Rookiezz Solutions builds websites, apps, AI automation and Odoo ERP for startups, SMEs and enterprises across Tamil Nadu. Official Odoo Implementation Partner.",
};

export const viewport: Viewport = {
  themeColor: "#050405",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} ${interTight.variable}`}>
      <body className="min-h-dvh">
        <RevealRoot />
        {children}
      </body>
    </html>
  );
}
