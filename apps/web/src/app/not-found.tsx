import Link from "next/link";

import { SiteHero } from "@/components/site-sections";

export default function NotFound() {
  return (
    <main id="main-content" tabIndex={-1}>
      <SiteHero
        title="Page not found"
        description="The page you were looking for may have moved."
      >
        <Link className="btn site-button" href="/">
          Return home
        </Link>
      </SiteHero>
    </main>
  );
}
