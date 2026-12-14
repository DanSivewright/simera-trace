import { cn } from "@simera-trace/ui/lib/utils";
import Image from "next/image";
import Link from "next/link";

type SiteHeroProps = {
  title: string;
  label?: string;
  description: string;
  image?: { src: string; alt: string };
  children?: React.ReactNode;
};

export function SiteHero({
  title,
  label,
  description,
  image,
  children,
}: SiteHeroProps) {
  return (
    <section
      aria-labelledby="page-title"
      className="section hero site-page-hero"
      data-enter
    >
      <div className={cn("wrap site-page-hero-grid", image && "site-split")}>
        <div className="site-hero-copy">
          {label && <p className="site-tag">{label}</p>}
          <h1 id="page-title">{title}</h1>
          <p className="site-lead">{description}</p>
          {children}
        </div>
        {image && (
          <div
            className="site-photo site-page-hero-photo"
            data-enter-media
            data-visual
          >
            <Image
              src={image.src}
              alt={image.alt}
              fill
              fetchPriority="high"
              sizes="(max-width: 767px) 90vw, 45vw"
              unoptimized
            />
          </div>
        )}
      </div>
    </section>
  );
}

export function SiteClose({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <section className="section site-close">
      <div className="wrap">
        <h2>{title}</h2>
        <p>{description}</p>
        <Link className="btn site-button" href="/contact">
          Contact the team
        </Link>
      </div>
    </section>
  );
}
