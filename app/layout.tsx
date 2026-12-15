import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "EVOLVE Business Summit 2027 | Building Beyond Survival",
  description: "A gathering for founders, professionals and ambitious builders ready to move from survival to sustainable growth.",
  metadataBase: new URL("https://evolve-business-summit.vercel.app"),
  openGraph: { title: "EVOLVE Business Summit 2027", description: "BUILDING BEYOND SURVIVAL · March 2027", type: "website" }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}