import type { CSSProperties } from "react";
import { hero } from "@/lib/content";

const headlineTop = "clamp(88px, 16svh, 170px)";

function TankPhoto({ className, style }: { className: string; style?: CSSProperties }) {
  return (
    <figure
      className={`shutter overflow-hidden ${className}`}
      style={{ borderRadius: "999px 999px 0 0", ...style }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/images/tank-in-trench.jpg"
        alt={hero.imageAlt}
        width={1200}
        height={1600}
        fetchPriority="high"
        className="h-full w-full object-cover"
      />
    </figure>
  );
}

/**
 * Ground level is the seam: an orange field above, a band of soil below.
 *
 * Below 1024px, or on any screen held upright, everything flows in order (headline, photo, sentence, button),
 * so nothing can overlap at any size and short landscape screens simply scroll.
 * On screens 1024px+ held sideways the photo becomes a straight column on the right margin,
 * from the top of the headline to the bottom of the screen.
 */
export function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] flex-col overflow-x-clip bg-orange lg:landscape:h-[100svh] lg:landscape:min-h-[620px]"
    >
      {/* Laptop and up: the photo as a column on the right */}
      <TankPhoto
        className="absolute bottom-0 right-[var(--margin)] z-10 hidden w-[30vw] max-w-[560px] lg:landscape:block"
        style={{ top: headlineTop }}
      />

      {/* Upper field: the headline (and, below 1024px, the photo sitting on the seam) */}
      <div className="frame flex flex-1 flex-col" style={{ paddingTop: headlineTop }}>
        <h1 className="display text-[clamp(44px,min(17vw,24svh),150px)] leading-[0.86] lg:landscape:text-[clamp(80px,12.6vw,210px)]">
          {hero.headlineLines.map((line) => (
            <span key={line} className="line-mask">
              <span>{line}</span>
            </span>
          ))}
        </h1>

        <div className="mt-8 flex flex-1 items-end justify-end lg:landscape:hidden">
          <TankPhoto className="relative z-10 -mb-11 aspect-[4/3] max-h-[42svh] w-[78%] max-w-[560px] sm:w-[60%]" />
        </div>
      </div>

      {/* Lower band: the soil */}
      <div className="on-soil relative bg-soil text-paper">
        <div className="frame fade-up flex flex-col items-start gap-6 pb-8 pt-[72px] lg:landscape:pb-10 lg:landscape:pr-[calc(30vw+var(--margin)*3)] lg:landscape:pt-10">
          <p className="max-w-[40ch] text-lead leading-[1.4]">{hero.subhead}</p>
          <a href="#book" className="btn btn-orange w-full sm:w-auto">
            {hero.primaryCta}
          </a>
        </div>
      </div>
    </section>
  );
}
