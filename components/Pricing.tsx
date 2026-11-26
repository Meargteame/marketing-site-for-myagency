import { pricing } from "@/lib/content";

const tileStyles = [
  { tile: "bg-sky text-ink", strip: "bg-sky-deep hover:bg-[#1d8fe3]" },
  { tile: "bg-orange text-ink", strip: "bg-orange-deep hover:bg-[#d45d06]" },
  { tile: "on-soil bg-soil text-paper", strip: "bg-black hover:bg-soil-2" },
];

/** Three equal tiles: what you pay the ad platforms, the one-time setup, and the fee per closed job. */
export function Pricing() {
  return (
    <section id="pricing" aria-labelledby="pricing-h" className="frame bg-lime py-[var(--section)]">
      <div data-reveal className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-8">
        <h2 id="pricing-h" className="head lg:col-span-7">
          {pricing.heading}
        </h2>
        <p className="lead max-w-[36ch] lg:col-span-5">{pricing.intro}</p>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-4 lg:mt-16 lg:grid-cols-3 lg:gap-2" data-reveal>
        {pricing.tiles.map((t, i) => {
          const s = tileStyles[i];
          return (
            <div key={t.name} className={`flex flex-col ${s.tile}`}>
              <div className="flex-1 p-7">
                <h3 className="text-lead font-black leading-[1.1] tracking-[-0.02em]">{t.name}</h3>
                <p className="display mt-3 text-[clamp(40px,3.9vw,56px)] leading-[1] tabular-nums">
                  {t.price}
                </p>
                <ul className="mt-6 flex flex-col gap-2 text-body leading-[1.4]">
                  {t.lines.map((l) => (
                    <li key={l}>{l}</li>
                  ))}
                </ul>
              </div>
              <a
                href="#book"
                className={`mt-6 flex h-16 items-center px-7 text-body font-medium transition-colors ${s.strip}`}
              >
                {pricing.cta}
              </a>
            </div>
          );
        })}
      </div>
    </section>
  );
}
