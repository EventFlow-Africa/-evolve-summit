import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "EVOLVE Business Summit 2027 | Building Beyond Survival",
  description: "A gathering for founders, professionals and ambitious builders ready to move from survival to sustainable growth.",
  keywords: ["EVOLVE Business Summit", "business summit Nigeria", "entrepreneurship", "business growth", "March 2027"],
  openGraph: {
    title: "EVOLVE Business Summit 2027 | Building Beyond Survival",
    description: "One room for bold ideas, practical knowledge and meaningful connections. March 2027, Nigeria.",
    type: "website",
    siteName: "EVOLVE Business Summit"
  },
  twitter: {
    card: "summary_large_image",
    title: "EVOLVE Business Summit 2027",
    description: "BUILDING BEYOND SURVIVAL · March 2027 · Nigeria"
  },
  robots: { index: true, follow: true }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}