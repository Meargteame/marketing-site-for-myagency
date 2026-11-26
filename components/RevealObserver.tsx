"use client";

import { useEffect } from "react";

/**
 * Adds .is-in to every [data-reveal] block once its top has come within the screen,
 * including blocks a fast scroll jumped straight past.
 */
export function RevealObserver() {
  useEffect(() => {
    // Runs straight from the scroll event (not requestAnimationFrame, which browsers pause
    // in background tabs); there are only a handful of blocks, so this stays cheap.
    let pending = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));

    const check = () => {
      const line = window.innerHeight * 0.9;
      pending = pending.filter((el) => {
        if (el.getBoundingClientRect().top < line) {
          el.classList.add("is-in");
          return false;
        }
        return true;
      });
      if (!pending.length) {
        window.removeEventListener("scroll", onScroll);
        window.removeEventListener("resize", onScroll);
      }
    };
    const onScroll = () => check();

    check();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);
  return null;
}
