import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { WordHighlight } from "@/components/savings-statement";

import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Thermal-XR energy saving",
  description:
    "A graphene coating for HVAC and refrigeration coils that helps existing cooling equipment reject heat.",
  alternates: { canonical: "/thermal-xr" },
};

export default function ThermalXrPage() {
  return (
    <main id="main-content" tabIndex={-1}>
      <section
        aria-labelledby="page-title"
        className={`section hero ${styles.hero}`}
        data-enter
      >
        <div className={`wrap ${styles.heroFrame}`}>
          <div className={`hero-text site-hero-copy ${styles.heroCopy}`}>
            <p className={styles.productName}>Thermal-XR</p>
            <h1 id="page-title">Graphene coating for cooling coils</h1>
            <p className={`site-lead ${styles.heroLead}`}>
              Thermal-XR helps existing HVAC and refrigeration coils release
              heat. Simera Trace works with operators in Africa and the Middle
              East.
            </p>
            <Link
              className={`btn site-button ${styles.action}`}
              href="/contact"
            >
              Discuss your cooling system
            </Link>
          </div>
          <div
            className={`site-photo ${styles.heroPhoto}`}
            data-enter-media
            data-visual
          >
            <Image
              alt="Technician applying Thermal-XR to heat exchange equipment"
              fetchPriority="high"
              fill
              loading="eager"
              sizes="(max-width: 720px) 88vw, (max-width: 1440px) 88vw, 1260px"
              src="/simera/coating-application.webp"
            />
          </div>
        </div>
      </section>

      <section
        aria-labelledby="coil-mechanism-title"
        className={`section ${styles.mechanism}`}
      >
        <div className={`wrap ${styles.mechanismGrid}`}>
          <div className={styles.mechanismHeading}>
            <h2 id="coil-mechanism-title">Thermal-XR on condenser coils</h2>
            <p className="site-lead">
              The coating increases the metal surface’s emissivity, helping the
              condenser release heat.
            </p>
          </div>
          <div className={`site-photo ${styles.systemPhoto}`} data-visual>
            <Image
              alt="Fans and coils on cooling equipment"
              fill
              sizes="(max-width: 1440px) 88vw, 1260px"
              src="/simera/cooling-system.webp"
            />
          </div>
          <div className={styles.coilDetail}>
            <h3>Compressor power</h3>
            <p>
              Better heat rejection can lower compressor head pressure and
              electricity use.
            </p>
          </div>
          <div className={styles.coilDetail}>
            <h3>Coil corrosion resistance</h3>
            <p>
              The coating has been tested for salt-spray resistance, relevant to
              cooling equipment in coastal and industrial settings.
            </p>
          </div>
        </div>
      </section>

      <section
        aria-labelledby="coil-measurement-title"
        className={`section ${styles.measurement}`}
      >
        <div className={`wrap ${styles.measurementInner}`}>
          <h2 id="coil-measurement-title">Cooling system power measurements</h2>
          <WordHighlight className={`${styles.statement} mo-wh__text`}>
            We compare power draw before and after treatment under{" "}
            <strong>comparable operating conditions.</strong>
          </WordHighlight>
          <dl className={styles.readings}>
            <div>
              <dt>Before coating</dt>
              <dd>
                Record power draw and the conditions the system runs under.
              </dd>
            </div>
            <div>
              <dt>After coating</dt>
              <dd>Check how power draw changes under a comparable load.</dd>
            </div>
          </dl>
          <Link className="site-text-link" href="/case-studies">
            See case studies
          </Link>
        </div>
      </section>

      <section
        aria-labelledby="coil-contact-title"
        className={`section ${styles.close}`}
      >
        <div className={`wrap ${styles.closeInner}`}>
          <div>
            <h2 id="coil-contact-title">Thermal-XR for your equipment</h2>
            <p className="site-lead">
              Tell us what you operate and what you want to measure. We can
              discuss a plan and share relevant field data.
            </p>
            <Link
              className={`btn site-button ${styles.action}`}
              href="/contact"
            >
              Discuss your cooling system
            </Link>
          </div>
          <div className={styles.closeArtwork} data-visual>
            <Image
              alt=""
              fill
              sizes="(max-width: 720px) 88vw, 43vw"
              src="/simera/footer-lattice.webp"
            />
          </div>
        </div>
      </section>
    </main>
  );
}
