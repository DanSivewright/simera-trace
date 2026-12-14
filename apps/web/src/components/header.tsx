"use client";

import { Menu, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { type KeyboardEvent, useRef, useState } from "react";

import { siteLinks } from "./site-links";

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  function closeOnEscape(event: KeyboardEvent) {
    if (event.key !== "Escape" || !open) return;
    setOpen(false);
    toggle.current?.focus();
  }

  return (
    <header className="site-header">
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <div className="wrap site-header-inner">
        <Link
          aria-label="Simera Trace home"
          className="site-logo"
          href="/"
          onClick={() => setOpen(false)}
        >
          <Image
            alt=""
            src="/simera/wordmark-light.webp"
            width={190}
            height={41}
            unoptimized
          />
        </Link>

        <button
          aria-controls="site-nav"
          aria-expanded={open}
          className="nav__toggle site-menu-toggle"
          onClick={() => setOpen((current) => !current)}
          onKeyDown={closeOnEscape}
          ref={toggle}
          type="button"
        >
          {open ? <X aria-hidden size={21} /> : <Menu aria-hidden size={21} />}
          <span>{open ? "Close" : "Menu"}</span>
        </button>

        <nav
          aria-label="Primary"
          className="nav site-nav"
          data-open={open}
          id="site-nav"
          onKeyDown={closeOnEscape}
        >
          <ul>
            {siteLinks.map(({ href, label }) => (
              <li key={href}>
                <Link
                  aria-current={pathname === href ? "page" : undefined}
                  href={href}
                  onClick={() => setOpen(false)}
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
