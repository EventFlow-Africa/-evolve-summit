import type { Metadata, Viewport } from "next";
import { DM_Sans, Outfit } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Cursor from "@/components/Cursor";
import Preloader from "@/components/Preloader";
import ScrollProgress from "@/components/ScrollProgress";

const dmSans = DM_Sans({ subsets: ["latin"], variable: "--font-dm-sans", display: "swap" });
const outfit = Outfit({ subsets: ["latin"], weight: ["700", "800"], variable: "--font-outfit", display: "swap" });

export const metadata: Metadata = {
  title: "EVOLVE Business Summit | Building Beyond Survival",
  description:
    "A full day of practical learning, meaningful conversations and new opportunities with the people shaping Nigeria's business landscape.",
};
export const viewport: Viewport = { themeColor: "#04072b" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${dmSans.variable} ${outfit.variable}`}>
      <body>
        <Preloader />
        <ScrollProgress />
        <Cursor />
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
