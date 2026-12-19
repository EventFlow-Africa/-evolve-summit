import type { Metadata } from "next";
import SponsorshipPage from "@/components/SponsorshipPage";

export const metadata: Metadata = {
  title: "Sponsorship | EVOLVE Business Summit",
  description: "Partner with EVOLVE Business Summit. Download the sponsorship deck.",
};

export default function Page() {
  return <SponsorshipPage />;
}