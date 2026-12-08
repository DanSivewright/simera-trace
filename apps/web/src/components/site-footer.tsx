import Image from "next/image";
import Link from "next/link";

import { siteLinks } from "./site-links";

export function SiteFooter() {
  return (
    <footer className="closing site-footer">
      <div className="wrap site-footer-grid">
        <nav aria-label="Footer">
          <div>
            <h2>Menu</h2>
            <ul>
              {siteLinks.map(({ href, label }) => (
                <li key={href}>
                  <Link href={href}>{label}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2>Resources</h2>
            <ul>
              <li>
                <Link href="/contact">Contact</Link>
              </li>
              <li>
                <Link href="/assessment">Assessment</Link>
              </li>
              <li>
                <Link href="/case-studies">Case studies</Link>
              </li>
            </ul>
          </div>
        </nav>
        <div className="site-footer-brand">
          <Image
            src="/simera/brandmark.webp"
            alt="Simera Trace"
            width={94}
            height={98}
            unoptimized
          />
          <p>© {new Date().getFullYear()} Simera Trace. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
