import type { Metadata } from "next";
import Link from "next/link";

import { SiteClose, SiteHero } from "@/components/site-sections";

export const metadata: Metadata = {
  title: "About Simera Trace",
  description:
    "How Simera Trace tests graphene coatings and lubricants on industrial equipment across Africa and the Middle East.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <main id="main-content" tabIndex={-1}>
      <SiteHero
        label="About Simera Trace"
        title="Graphene for cooling systems and fleets"
        description="We work with industrial operators in Africa and the Middle East to evaluate graphene treatments using their equipment and operating data."
        image={{
          src: "/simera/coating-application.webp",
          alt: "Technician coating heat exchange equipment",
        }}
      />
      <section className="section site-editorial">
        <div className="wrap site-split">
          <div>
            <h2>Two treatments, one measurement process</h2>
            <p>
              We work with operations and maintenance teams to agree what to
              measure, record a baseline and compare performance under
              comparable loads.
            </p>
          </div>
          <ul className="site-editorial-row-list">
            <li>
              <h3>Thermal-XR</h3>
              <p>
                A surface coating for HVAC and refrigeration coils that improves
                heat rejection.
              </p>
              <Link className="site-text-link" href="/thermal-xr">
                See Thermal-XR
              </Link>
            </li>
            <li>
              <h3>G-Lubricant</h3>
              <p>
                A graphene additive that works with existing engine oil to
                reduce friction in diesel equipment.
              </p>
              <Link className="site-text-link" href="/fuel-saving">
                See G-Lubricant
              </Link>
            </li>
          </ul>
        </div>
      </section>
      <SiteClose
        title="An evaluation for your equipment"
        description="Tell us which assets you operate and what you want to measure."
      />
    </main>
  );
}
