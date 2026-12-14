import type { Metadata } from "next";

import { ContactForm } from "@/components/forms/contact-form";
import { SiteHero } from "@/components/site-sections";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Discuss Thermal-XR for HVAC and refrigeration or G-Lubricant for diesel equipment with Simera Trace.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <main id="main-content" tabIndex={-1}>
      <SiteHero
        title="Talk to Simera Trace"
        description="Tell us about your operation and what you want to measure. We can discuss whether Thermal-XR or G-Lubricant fits your equipment."
      >
        <a className="btn site-button" href="#enquiry">
          Open the enquiry form
        </a>
      </SiteHero>
      <section
        aria-labelledby="enquiry-heading"
        className="section site-form-section"
        id="enquiry"
      >
        <div className="wrap site-form-wrap">
          <h2 id="enquiry-heading">Send an enquiry</h2>
          <div className="site-form-panel">
            <ContactForm />
          </div>
        </div>
      </section>
    </main>
  );
}
