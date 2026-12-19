import type { Metadata } from "next";
import { Suspense } from "react";
import RegisterClient from "@/components/RegisterClient";

export const metadata: Metadata = {
  title: "Join the waitlist | EVOLVE Business Summit",
  description: "Ticket sales aren't open yet. Join the waitlist for EVOLVE Business Summit.",
};

export default function Page() {
  return (
    <Suspense fallback={null}>
      <RegisterClient />
    </Suspense>
  );
}