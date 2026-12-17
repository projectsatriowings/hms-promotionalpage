import type { Metadata } from "next";
import PricingClient from "@/components/PricingClient";

export const metadata: Metadata = {
  title: "Pricing — Atriowings HMS",
  description: "Standard, Pro and Premium plans for Atriowings HMS hospital management software. Compare OPD, inpatient, diagnostics, pharmacy, billing and multi-hospital modules.",
};

export default function PricingPage() {
  return <><PricingClient /></>;
}
