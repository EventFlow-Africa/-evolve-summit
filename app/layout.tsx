import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "EVOLVE Business Summit 2027 | Building Beyond Survival",
  description: "Join EVOLVE Business Summit, a gathering of entrepreneurs, professionals and ambitious individuals for practical business learning, networking, growth insights and new opportunities.",
  keywords: ["EVOLVE Business Summit", "business summit Nigeria", "entrepreneurship", "business growth", "March 2027"],
  openGraph: {
    title: "EVOLVE Business Summit 2027 | Building Beyond Survival",
    description: "A full day of practical learning, meaningful conversations and new opportunities with the people shaping Nigeria's business landscape.",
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