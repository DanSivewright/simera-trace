import type { Metadata } from "next";
import Link from "next/link";

import { SiteHero } from "@/components/site-sections";

export const metadata: Metadata = {
  title: "Case studies",
  description:
    "Request Thermal-XR case studies and measured results from condenser retrofits.",
  alternates: { canonical: "/case-studies" },
};

export default function CaseStudiesPage() {
  return (
    <main id="main-content" tabIndex={-1}>
      <SiteHero
        title="Thermal-XR case studies"
        description="Ask for the test conditions and measured electricity use from Thermal-XR condenser retrofit installations."
        image={{
          src: "/simera/cooling-system.webp",
          alt: "Fans and coils on an outdoor cooling system",
        }}
      >
        <Link className="btn site-button" href="/contact">
          Request case studies
        </Link>
      </SiteHero>
    </main>
  );
}
