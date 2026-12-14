"use client";

import { useEffect, useRef } from "react";

import styles from "./page.module.css";

export function MeasurementStatement() {
  const statement = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const element = statement.current;
    if (!element) return;

    let active = true;
    let destroy: (() => void) | undefined;
    const loaderUrl = "/assets/moments/moments.js";

    async function mountHighlight() {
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
    }

    void mountHighlight();
    return () => {
      active = false;
      destroy?.();
    };
  }, []);

  return (
    <p
      className={`${styles.statement} mo-wh__text`}
      data-moment="word-highlight"
      ref={statement}
    >
      We compare power draw before and after treatment under{" "}
      <strong>comparable operating conditions.</strong>
    </p>
  );
}
