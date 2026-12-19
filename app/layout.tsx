import type { Metadata, Viewport } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Cursor from "@/components/Cursor";
import Preloader from "@/components/Preloader";
import ScrollProgress from "@/components/ScrollProgress";

export const metadata: Metadata = {
  title: "EVOLVE Business Summit | Building Beyond Survival",
  description:
    "A full day of practical learning, meaningful conversations and new opportunities with the people shaping Nigeria's business landscape.",
};
export const viewport: Viewport = { themeColor: "#04072b" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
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
