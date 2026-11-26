"use client";

import { useState } from "react";
import { faq } from "@/lib/content";

/** Plain accordion: heading on the left, questions on the right, one open at a time. */
export function Faq() {
  const [open, setOpen] = useState(0);

  return (
    <section
      id="faq"
      aria-labelledby="faq-h"
      className="on-soil frame scroll-mt-0 bg-soil py-[var(--section)] text-paper"
    >
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-5" data-reveal>
          <h2 id="faq-h" className="head lg:sticky lg:top-10">
            {faq.heading}
          </h2>
        </div>

        <div className="flex flex-col gap-2 lg:col-span-7">
          {faq.items.map((item, i) => {
            const isOpen = open === i;
            return (
              <div key={item.q} className={isOpen ? "bg-orange text-ink" : "bg-soil-2"}>
                <h3>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`faq-a-${i}`}
                    onClick={() => setOpen(isOpen ? -1 : i)}
                    className="flex w-full items-center justify-between gap-6 px-5 py-5 text-left text-body font-medium leading-[1.3] transition-colors md:px-7 md:text-lead"
                  >
                    <span>{item.q}</span>
                    <span aria-hidden="true" className="text-lead leading-none">
                      {isOpen ? "–" : "+"}
                    </span>
                  </button>
                </h3>
                <div
                  id={`faq-a-${i}`}
                  hidden={!isOpen}
                  className="max-w-[60ch] px-5 pb-7 text-body md:px-7"
                >
                  {item.a}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
