import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { SavingsStatement } from "@/components/savings-statement";

import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "About Simera Trace",
  description:
    "How Simera Trace tests graphene coatings and lubricants on industrial equipment across Africa and the Middle East.",
  alternates: { canonical: "/about" },
};

const treatments = [
  {
    href: "/thermal-xr",
    name: "Thermal-XR",
    description:
      "A coating that helps HVAC and refrigeration coils release heat.",
    image: "/simera/cooling-system.webp",
    alt: "Fan assemblies on cooling equipment",
  },
  {
    href: "/fuel-saving",
    name: "G-Lubricant",
    description:
      "An additive that works with existing engine oil to reduce friction in diesel equipment.",
    image: "/simera/fleet.webp",
    alt: "Heavy diesel haul trucks",
  },
] as const;

export default function AboutPage() {
  return (
    <main id="main-content" tabIndex={-1}>
      <section
        aria-labelledby="page-title"
        className={`section hero ${styles.hero}`}
        data-enter
      >
        <div className={`wrap ${styles.heroStage}`}>
          <div className={`hero-text ${styles.heroCopy}`}>
            <div className="site-hero-copy">
              <p className="site-tag">About Simera Trace</p>
              <h1 id="page-title">Graphene trials on industrial equipment</h1>
            </div>
            <div className="site-hero-copy">
              <p className="site-lead">
                We help operations and maintenance teams evaluate graphene
                treatments in Africa and the Middle East.
              </p>
              <a className="btn site-button" href="#how-we-measure">
                See how we measure results
              </a>
            </div>
          </div>
          <div
            className={`site-photo ${styles.heroImage}`}
            data-enter-media
            data-visual
          >
            <Image
              alt="Technician applying a coating to heat exchange equipment"
              fetchPriority="high"
              fill
              loading="eager"
              sizes="(max-width: 1440px) 88vw, 1260px"
              src="/simera/coating-application.webp"
            />
          </div>
        </div>
      </section>

      <section
        aria-labelledby="measurement-title"
        className={`section ${styles.measurement}`}
        id="how-we-measure"
      >
        <div className={`wrap ${styles.measurementInner}`}>
          <h2 id="measurement-title">Graphene trial measurements</h2>
          <SavingsStatement />
          <ol className={styles.steps}>
            <li>
              <h3>Equipment baseline</h3>
              <p>
                Agree which equipment to include and which readings matter to
                your team.
              </p>
            </li>
            <li>
              <h3>Coating or lubricant</h3>
              <p>Apply the coating or lubricant to the agreed equipment.</p>
            </li>
            <li>
              <h3>Equipment performance</h3>
              <p>Compare the readings with your team to see what changed.</p>
            </li>
          </ol>
        </div>
      </section>

      <section
        aria-labelledby="treatments-title"
        className={`section ${styles.treatments}`}
      >
        <div className="wrap">
          <h2 id="treatments-title">
            Treatments for cooling systems and fleets
          </h2>
          <ul className={styles.treatmentList}>
            {treatments.map(({ href, name, description, image, alt }) => (
              <li key={href}>
                <div
                  className={`site-photo ${styles.treatmentPhoto}`}
                  data-visual
                >
                  <Image
                    alt={alt}
                    fill
                    sizes="(max-width: 700px) 88vw, 44vw"
                    src={image}
                  />
                </div>
                <h3>{name}</h3>
                <p>{description}</p>
                <Link className="site-text-link" href={href}>
                  See {name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section
        aria-labelledby="about-contact-title"
        className={`section ${styles.close}`}
      >
        <div className={`wrap ${styles.closeGrid}`}>
          <div>
            <h2 id="about-contact-title">A trial for your site</h2>
            <p className="site-lead">
              Tell us which cooling systems or vehicles you operate and what you
              want to measure.
            </p>
            <Link className="btn site-button" href="/contact">
              Contact the team
            </Link>
          </div>
          <div className={styles.map} data-visual>
            <Image
              alt=""
              height={672}
              sizes="(max-width: 700px) 70vw, 38vw"
              src="/simera/africa-network.webp"
              width={645}
            />
          </div>
        </div>
      </section>
    </main>
  );
}
