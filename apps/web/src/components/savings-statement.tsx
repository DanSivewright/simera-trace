"use client";

import { useEffect, useRef } from "react";

export function SavingsStatement() {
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
        if (active) destroy = moment?.destroy;
        else moment?.destroy?.();
      } catch {
        element.classList.add("mo-safe");
      }
    };

    void enableMotion();
    return () => {
      active = false;
      destroy?.();
    };
  }, []);

  return (
    <p
      ref={statement}
      className="site-lead proof-statement"
      data-moment="word-highlight"
    >
      We work with your team to establish a <strong>baseline</strong> and
      measure results under comparable operating conditions.
    </p>
  );
}
