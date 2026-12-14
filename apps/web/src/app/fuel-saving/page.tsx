import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { WordHighlight } from "@/components/savings-statement";

import styles from "./fuel-saving.module.css";

const trialSteps = [
  {
    title: "Diesel equipment",
    description:
      "Agree which vehicles or machines to include with your maintenance team.",
  },
  {
    title: "Fuel and wear baseline",
    description:
      "Record fuel use and wear indicators before adding G-Lubricant to the engine oil already in use.",
  },
  {
    title: "Compare the results",
    description:
      "Measure fuel use and wear under comparable operating loads to inform a rollout decision.",
  },
];

const videos = [
  {
    href: "https://www.youtube.com/watch?v=0fbQX5VJmew",
    title: "What is graphene?",
  },
  {
    href: "https://www.youtube.com/watch?v=caQDxMrn3-k&t=1s",
    title: "Adding graphene to engine oil",
  },
  {
    href: "https://www.youtube.com/watch?v=283T7qWY538",
    title: "Graphene and other lubricants",
  },
];

export const metadata: Metadata = {
  title: "G-Lubricant fuel saving",
  description:
    "Graphene lubrication for mining and other heavy diesel equipment, with on-site measurements of fuel and wear.",
  alternates: { canonical: "/fuel-saving" },
};

export default function FuelSavingPage() {
  return (
    <main id="main-content" tabIndex={-1}>
      <section
        aria-labelledby="page-title"
        className={`section hero ${styles.hero}`}
        data-enter
      >
        <div className={`wrap ${styles.heroStage}`}>
          <div className={`hero-text ${styles.heroContent}`}>
            <p className="site-tag">G-Lubricant</p>
            <h1 id="page-title">Graphene lubricant for diesel fleets</h1>
            <p className="site-lead">
              G-Lubricant helps reduce engine friction and wear. We work with
              fleet operators in Africa and the Middle East to measure changes
              on their equipment.
            </p>
            <Link
              className={`btn site-button ${styles.heroButton}`}
              href="/assessment"
            >
              Assess your fuel savings
            </Link>
          </div>
          <div className={styles.fleet} data-visual data-enter-media>
            <Image
              alt="Mining haul trucks at an industrial site"
              fetchPriority="high"
              fill
              loading="eager"
              sizes="(max-width: 1440px) 88vw, 1260px"
              src="/simera/fleet.webp"
            />
          </div>
        </div>
      </section>

      <section
        aria-labelledby="fleet-trial-title"
        className={`section ${styles.trial}`}
      >
        <div className={`wrap ${styles.trialContent}`}>
          <div>
            <h2 id="fleet-trial-title">G-Lubricant fleet trial</h2>
            <WordHighlight className="mo-wh__text site-lead">
              Measure changes in fuel use and wear on your own equipment.
            </WordHighlight>
          </div>
          <ol className={styles.steps}>
            {trialSteps.map((step, index) => (
              <li key={step.title}>
                <span aria-hidden="true" className={styles.stepNumber}>
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section
        aria-labelledby="graphene-videos-title"
        className={`section ${styles.education}`}
      >
        <div className={`wrap ${styles.educationContent}`}>
          <div>
            <h2 id="graphene-videos-title">Graphene and engine oil</h2>
            <ul className={styles.videoList}>
              {videos.map(({ href, title }) => (
                <li key={href}>
                  <a className="site-text-link" href={href}>
                    {title}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className={styles.lattice} data-visual>
            <Image
              alt=""
              fill
              sizes="(max-width: 767px) 88vw, 43vw"
              src="/simera/graphene-lattice.webp"
            />
          </div>
        </div>
      </section>

      <section
        aria-labelledby="trial-contact-title"
        className={`section ${styles.close}`}
      >
        <div className={`wrap ${styles.closeContent}`}>
          <div>
            <h2 id="trial-contact-title">A lubricant trial for your fleet</h2>
            <p className="site-lead">
              Tell us what equipment you run and which fuel or wear measures you
              want to track.
            </p>
            <Link
              className={`btn site-button ${styles.closeButton}`}
              href="/contact"
            >
              Contact the team
            </Link>
          </div>
          <div className={styles.closeArtwork} data-visual>
            <Image
              alt=""
              fill
              sizes="(max-width: 1440px) 88vw, 1260px"
              src="/simera/footer-lattice.webp"
            />
          </div>
        </div>
      </section>
    </main>
  );
}
