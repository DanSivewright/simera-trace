import type { Metadata } from "next";
import Link from "next/link";

import { SiteClose, SiteHero } from "@/components/site-sections";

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
      <SiteHero
        label="G-Lubricant"
        title="Graphene lubricant for diesel fleets"
        description="G-Lubricant is a graphene additive for existing engine oil in heavy equipment. It helps reduce friction and wear between moving parts."
        image={{
          src: "/simera/fleet.webp",
          alt: "Mining haul trucks at an industrial site",
        }}
      >
        <Link className="btn site-button" href="/assessment">
          Assess your fuel savings
        </Link>
      </SiteHero>
      <section className="section site-editorial">
        <div className="wrap site-split">
          <div>
            <h2>Fuel and wear measurements on your fleet</h2>
            <p>
              We work with your maintenance team to agree which assets to
              include and compare their fuel use and wear indicators under
              typical operating loads.
            </p>
          </div>
          <ul className="site-editorial-row-list">
            <li>
              <h3>Existing oil programme</h3>
              <p>
                The additive is mixed into the engine oil already used by the
                equipment.
              </p>
            </li>
            <li>
              <h3>On-site evaluation</h3>
              <p>
                We start from your baseline, then use measurements from your
                equipment to inform rollout.
              </p>
            </li>
            <li>
              <h3>Videos on graphene lubrication</h3>
              <ul className="site-video-links">
                {videos.map(({ href, title }) => (
                  <li key={href}>
                    <a className="site-text-link" href={href}>
                      {title}
                    </a>
                  </li>
                ))}
              </ul>
            </li>
          </ul>
        </div>
      </section>
      <SiteClose
        title="A trial for your fleet"
        description="Share the equipment you operate and the outcomes you want to measure."
      />
    </main>
  );
}
