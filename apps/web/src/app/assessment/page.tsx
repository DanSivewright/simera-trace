import type { Metadata } from "next";
import Link from "next/link";

import { AssessmentWizard } from "@/components/forms/assessment-wizard";
import { SiteHero } from "@/components/site-sections";

export const metadata: Metadata = {
  title: "Mine fuel savings assessment",
  description:
    "Estimate potential fuel and operating cost savings using figures from your mining fleet.",
  alternates: { canonical: "/assessment" },
};

export default function AssessmentPage() {
  return (
    <main id="main-content" tabIndex={-1}>
      <SiteHero
        title="Fuel savings assessment for mines"
        description="Use your fleet size, diesel usage and haulage costs to estimate potential savings. An on-site evaluation can establish what your equipment achieves."
      >
        <a className="btn site-button" href="#assessment">
          Start the assessment
        </a>
      </SiteHero>
      <section
        aria-labelledby="assessment-heading"
        className="section site-form-section"
        id="assessment"
      >
        <div className="wrap site-form-wrap">
          <h2 id="assessment-heading">Mine and fleet details</h2>
          <AssessmentWizard />
          <p className="site-form-note">
            Have results to validate on your site?{" "}
            <Link href="/contact" className="site-text-link">
              Contact the team
            </Link>
          </p>
        </div>
      </section>
    </main>
  );
}
