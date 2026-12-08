import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { ContactForm } from "@/components/forms/contact-form";
import { SavingsStatement } from "@/components/savings-statement";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const benefits = [
  {
    title: "Electricity use in cooling systems",
    body: "Thermal-XR helps condenser coils reject heat, reducing the load on the compressor.",
  },
  {
    title: "Friction and wear in diesel engines",
    body: "G-Lubricant works with existing engine oil to reduce friction between moving parts.",
  },
  {
    title: "Performance measured on site",
    body: "We compare readings from your equipment before and after treatment.",
  },
];

export default function HomePage() {
  return (
    <main id="main-content" tabIndex={-1}>
      <section
        aria-labelledby="page-title"
        className="section hero home-hero"
        data-enter
      >
        <div className="home-hero-backdrop" data-enter-media data-visual>
          <Image
            src="/simera/graphene-lattice.webp"
            alt=""
            fill
            fetchPriority="high"
            sizes="100vw"
            unoptimized
          />
        </div>
        <div className="wrap home-hero-inner">
          <div className="site-hero-copy">
            <h1 id="page-title">
              Using <em>graphene</em> to improve industrial equipment
              performance
            </h1>
            <p className="site-lead">
              Thermal-XR for cooling systems and G-Lubricant for diesel fleets
              in Africa and the Middle East.
            </p>
            <a className="btn site-button" href="#how-it-works">
              See how it works
            </a>
          </div>
        </div>
        <p className="home-brandline">
          Pioneering the benefits of graphene in Africa
        </p>
      </section>

      <section
        aria-labelledby="how-it-works-title"
        className="section home-applications"
        id="how-it-works"
      >
        <div className="wrap site-split home-application-grid">
          <div>
            <h2 id="how-it-works-title">Energy savings for cooling systems</h2>
            <p className="site-lead">
              Thermal-XR is a graphene coating for the coils in commercial and
              industrial cooling equipment. It helps existing HVAC and
              refrigeration systems release heat more effectively.
            </p>
            <Link className="site-text-link" href="/thermal-xr">
              See Thermal-XR
            </Link>
          </div>
          <Link
            aria-label="See Thermal-XR"
            className="site-photo site-photo-linked"
            data-visual
            href="/thermal-xr"
          >
            <Image
              src="/simera/cooling-system.webp"
              alt="Fans and coils on an outdoor cooling system"
              fill
              sizes="(max-width: 767px) 90vw, 45vw"
              unoptimized
            />
          </Link>
        </div>

        <div className="home-benefits">
          <div className="home-benefits-backdrop" data-visual>
            <Image
              src="/simera/fleet.webp"
              alt=""
              fill
              sizes="100vw"
              unoptimized
            />
          </div>
          <div className="wrap">
            <ul className="home-benefits-list">
              {benefits.map(({ title, body }) => (
                <li key={title}>
                  <h3>{title}</h3>
                  <p>{body}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section aria-labelledby="proof-title" className="section home-proof">
        <div className="wrap site-split home-proof-grid">
          <div>
            <h2 id="proof-title">
              First we <em>prove the savings</em>
            </h2>
            <SavingsStatement />
            <p>
              Graphene is a layer of carbon one atom thick. In cooling and
              lubrication, the treatment is evaluated against the demands of
              your equipment.
            </p>
            <Link
              className="btn site-button site-button-quiet"
              href="/assessment"
            >
              Assess your fuel savings
            </Link>
          </div>
          <div className="home-proof-map" data-visual>
            <Image
              src="/simera/africa-network.webp"
              alt=""
              width={645}
              height={672}
              sizes="(max-width: 767px) 65vw, 34vw"
              unoptimized
            />
          </div>
        </div>
      </section>

      <section
        aria-labelledby="contact-title"
        className="section home-contact"
        id="contact"
      >
        <div className="wrap home-contact-grid">
          <div className="site-photo home-contact-photo" data-visual>
            <Image
              src="/simera/coating-application.webp"
              alt="Technician applying Thermal-XR to heat exchange equipment"
              fill
              sizes="(max-width: 767px) 90vw, 45vw"
              unoptimized
            />
            <Image
              className="contact-brandmark"
              src="/simera/brandmark.webp"
              alt=""
              width={98}
              height={102}
              unoptimized
            />
            <p>
              Energy and equipment life <em>on your site</em>
            </p>
          </div>
          <div className="home-contact-panel">
            <h2 id="contact-title">
              Let’s start a <em>conversation</em>
            </h2>
            <p>
              Tell us about your cooling equipment or fleet and what you want to
              measure.
            </p>
            <ContactForm compact />
          </div>
        </div>
      </section>
    </main>
  );
}
