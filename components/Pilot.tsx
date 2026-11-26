import { pilot } from "@/lib/content";

/** The pilot offer: heading on the left, the plain story and one action on the right. */
export function Pilot() {
  return (
    <section aria-labelledby="pilot-h" className="frame bg-orange py-[var(--section)]">
      <div data-reveal className="grid gap-10 lg:grid-cols-12 lg:gap-8">
        <h2 id="pilot-h" className="head lg:col-span-5">
          {pilot.heading}
        </h2>
        <div className="lg:col-span-7">
          {pilot.paragraphs.map((p) => (
            <p key={p} className="lead mb-6 max-w-[42ch]">
              {p}
            </p>
          ))}
          <a href="#book" className="btn btn-soil mt-4">
            {pilot.cta}
          </a>
        </div>
      </div>
    </section>
  );
}
