import type { Metadata } from "next";
import PreviewSite from "@/components/PreviewSite";

export const metadata: Metadata = {
  title: "Enterprise HMS — Hospital Management Software",
  description:
    "Clinic plans, Hospital plans and a Custom plan for Atriowings HMS hospital management software. GST extra.",
};

export default function PricingPage() {
  return <PreviewSite initialPage="pricing" />;
}
