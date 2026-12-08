import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { SiteClose, SiteHero } from "@/components/site-sections";

export const metadata: Metadata = {
  title: "Thermal-XR energy saving",
  description:
    "A graphene coating for HVAC and refrigeration coils that helps existing cooling equipment reject heat.",
  alternates: { canonical: "/thermal-xr" },
};

export default function ThermalXrPage() {
  return (
    <main id="main-content" tabIndex={-1}>
      <SiteHero
        label="Thermal-XR"
        title="Graphene coating for cooling systems"
        description="Thermal-XR helps HVAC and refrigeration coils release heat. Better heat rejection can lower the work a compressor needs to do on existing equipment."
        image={{
          src: "/simera/cooling-system.webp",
          alt: "Fans and coils on an outdoor cooling system",
        }}
      >
        <Link className="btn site-button" href="/contact">
          Discuss your cooling system
        </Link>
      </SiteHero>
      <section className="section site-editorial">
        <div className="wrap site-split">
          <div>
            <h2>How coil coating affects the compressor</h2>
            <p>
              Thermal-XR increases the emissivity of a metal surface, helping
              condenser coils reject heat. This can lower compressor head
              pressure and electricity use.
            </p>
            <p>
              We compare power draw and operating conditions before and after
              treatment to establish what changed on your system.
            </p>
            <p>
              The coating has been tested for salt-spray corrosion resistance.
              That matters for the life of equipment in coastal and industrial
              settings.
            </p>
            <Link className="site-text-link" href="/case-studies">
              See case studies
            </Link>
          </div>
          <div className="site-photo site-page-hero-photo" data-visual>
            <Image
              src="/simera/coating-application.webp"
              alt="Technician applying a coating to heat exchange equipment"
              fill
              sizes="(max-width: 767px) 90vw, 45vw"
              unoptimized
            />
          </div>
        </div>
      </section>
      <SiteClose
        title="Thermal-XR for your site"
        description="Tell us about your HVAC or refrigeration equipment so we can discuss a measurement plan and share relevant field data."
      />
    </main>
  );
}
