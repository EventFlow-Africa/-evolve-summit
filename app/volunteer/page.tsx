import type { Metadata } from "next";
import ComingSoon from "@/components/ComingSoon";

export const metadata: Metadata = { title: "Volunteer | EVOLVE Business Summit" };

export default function Page() {
  return <ComingSoon title="Volunteer" />;
}
