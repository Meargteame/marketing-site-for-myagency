"use client";

import { useEffect, useState } from "react";
import { config, header } from "@/lib/content";

/**
 * Phones only: call and book, always in reach of a thumb. Hidden on the first screen
 * (the hero has its own button) and while the booking form is on screen.
 */
export function MobileCtaBar() {
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const hero = document.getElementById("top");
    const book = document.getElementById("book");
    const update = () => {
      const past = hero ? hero.getBoundingClientRect().bottom < 0 : window.scrollY > 600;
      // no need for the bar while the booking form itself is on screen
      const b = book?.getBoundingClientRect();
      const atBooking = b ? b.top < window.innerHeight && b.bottom > 0 : false;
      setShown(past && !atBooking);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <div
      aria-hidden={!shown}
      className={`on-soil fixed inset-x-0 bottom-0 z-50 flex gap-2 bg-soil p-2 transition-transform duration-300 sm:hidden ${
        shown ? "translate-y-0" : "pointer-events-none translate-y-full"
      }`}
    >
      {config.phoneHref && (
        <a
          href={`tel:${config.phoneHref}`}
          aria-label={`${header.callLabel}: ${config.phoneDisplay}`}
          tabIndex={shown ? 0 : -1}
          className="btn btn-orange min-h-[56px] flex-1 px-4"
        >
          Call
        </a>
      )}
      <a
        href="#book"
        tabIndex={shown ? 0 : -1}
        className="btn btn-accent min-h-[56px] flex-[2] px-4"
      >
        {header.bookCta}
      </a>
    </div>
  );
}
