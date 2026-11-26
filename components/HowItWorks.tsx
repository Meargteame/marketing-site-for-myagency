import { howItWorks } from "@/lib/content";

/**
 * One verb at a time: each stage is a full screen with its photograph,
 * and the verb holds the centre while the picture passes behind it.
 */
export function HowItWorks() {
  return (
    <section id="how" aria-labelledby="how-h" className="scroll-mt-0 bg-soil text-paper">
      <h2 id="how-h" className="sr-only">
        {howItWorks.heading}
      </h2>
      {howItWorks.steps.map((s) => (
        <article
          key={s.verb}
          className="relative h-[100svh] min-h-[560px]"
          style={{ overflow: "clip" }}
          aria-label={s.verb}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={s.image}
            alt={s.alt}
            width={1800}
            height={1200}
            loading="lazy"
            className="push absolute inset-0 h-full w-full object-cover"
            style={{ objectPosition: s.position }}
          />
          <div className="absolute inset-0 bg-black/40" aria-hidden="true" />
          <div
            className="relative h-[calc(100%-180px)] text-[24vw] md:text-[clamp(96px,17vw,300px)]"
            style={{ paddingTop: "calc(50svh - 0.5em)" }}
          >
            <h3
              className="display sticky text-center leading-[1] text-paper"
              style={{ top: "calc(50svh - 0.5em)" }}
            >
              {s.verb}
            </h3>
          </div>
          <p className="absolute inset-x-0 bottom-0 bg-soil px-[var(--margin)] py-5 text-body leading-[1.5] md:bottom-[var(--margin)] md:left-[var(--margin)] md:right-auto md:max-w-[44ch] md:px-6 md:text-body">
            {s.body}
          </p>
        </article>
      ))}
    </section>
  );
}
