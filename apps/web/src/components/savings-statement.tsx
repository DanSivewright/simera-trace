"use client";

import { useEffect, useRef } from "react";

export function WordHighlight({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const statement = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const element = statement.current;
    if (!element) return;

    let active = true;
    let destroy: (() => void) | undefined;
    const loaderUrl = "/assets/moments/moments.js";
    const enableMotion = async () => {
      try {
        const { mount } = await import(
          /* turbopackIgnore: true */ /* webpackIgnore: true */ loaderUrl
        );
        if (!active) return;

        const moment = await mount(element);
        if (!active) {
          moment?.destroy?.();
          return;
        }

        destroy = moment?.destroy;
        // Keep the split words readable as an ordinary paragraph.
        element.removeAttribute("aria-label");
        for (const word of element.querySelectorAll(".mo-w[aria-hidden]")) {
          word.removeAttribute("aria-hidden");
        }
      } catch {
        if (active) element.classList.add("mo-safe");
      }
    };

    void enableMotion();
    return () => {
      active = false;
      destroy?.();
    };
  }, []);

  return (
    <p ref={statement} className={className} data-moment="word-highlight">
      {children}
    </p>
  );
}

export function SavingsStatement() {
  return (
    <WordHighlight className="site-lead proof-statement">
      We work with your team to establish a <strong>baseline</strong> and
      measure results under comparable operating conditions.
    </WordHighlight>
  );
}
