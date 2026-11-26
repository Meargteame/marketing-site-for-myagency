import { config, credits, footer, header } from "@/lib/content";

const heights = [100, 78, 88, 64, 94, 72, 100, 82, 68, 90];
const tones = ["var(--color-orange)", "var(--color-sky)", "var(--color-lime)"];

function Wordmark({
  rows,
  width,
  rowH,
  className,
}: {
  rows: string[];
  width: number;
  rowH: number;
  className: string;
}) {
  const gap = 4;
  let n = 0;
  return (
    <svg
      viewBox={`0 0 ${width} ${rows.length * rowH + (rows.length - 1) * gap}`}
      className={className}
      role="img"
      aria-label="Groundwork Leads"
    >
      {rows.map((row, r) => {
        const letters = row.split("");
        const w = (width - gap * (letters.length - 1)) / letters.length;
        const base = (r + 1) * rowH + r * gap;
        return letters.map((l, i) => {
          const k = n++;
          const h = (heights[k % heights.length] / 100) * rowH;
          const x = i * (w + gap);
          return (
            <g key={k}>
              <rect x={x} y={base - h} width={w} height={h} fill={tones[k % 3]} />
              <text
                x={x + w / 2}
                y={base - 8}
                textAnchor="middle"
                fontSize={Math.min(w * 0.98, rowH * 0.42)}
                fontWeight={900}
                letterSpacing="-0.02em"
                fill="var(--color-soil)"
                style={{ fontFamily: "var(--font-display)" }}
              >
                {l}
              </text>
            </g>
          );
        });
      })}
    </svg>
  );
}

/** The name closes the page built from blocks, like the ground it's named for. */
export function Footer() {
  const year = 2026; // static export: keep deterministic; bump at launch if needed

  return (
    <footer className="on-soil frame bg-soil pb-28 pt-[var(--section)] text-paper sm:pb-12">
      <Wordmark className="block w-full" rows={["GROUNDWORK"]} width={1000} rowH={300} />

      <div className="mt-14 grid gap-10 lg:grid-cols-12 lg:gap-8">
        <p className="text-lead font-medium leading-[1.35] lg:col-span-4">{footer.tagline}</p>
        <nav aria-label="Footer" className="flex flex-col gap-3 text-body lg:col-span-4">
          {header.links.map((l) => (
            <a key={l.href} href={l.href} className="w-fit hover:underline">
              {l.label}
            </a>
          ))}
          <a href={footer.privacyHref} className="w-fit hover:underline">
            {footer.privacyLabel}
          </a>
        </nav>
        <div className="flex flex-col gap-3 text-body lg:col-span-4">
          {config.phoneHref && (
            <a href={`tel:${config.phoneHref}`} className="w-fit hover:underline">
              {config.phoneDisplay}
            </a>
          )}
          <a href={`mailto:${config.email}`} className="w-fit break-all hover:underline">
            {config.email}
          </a>
        </div>
      </div>

      <div className="mt-14 flex flex-wrap items-center justify-between gap-6">
        <p className="text-small">
          © {year} {footer.copyright}. All rights reserved.
        </p>
        <a href="#book" className="btn btn-accent min-h-[48px] px-5 text-body">
          {header.bookCta}
        </a>
      </div>

      <details className="group mt-10 text-small">
        <summary className="w-fit cursor-pointer list-none underline underline-offset-4">
          Photo credits
        </summary>
        <ul className="mt-4 flex max-w-[90ch] flex-col gap-1 leading-[1.6]">
          {credits.map((c) => (
            <li key={c.page}>
              <a href={c.page} className="underline underline-offset-2">
                {c.title}
              </a>{" "}
              by {c.by},{" "}
              <a href={c.licenseUrl} className="underline underline-offset-2">
                {c.license}
              </a>
            </li>
          ))}
        </ul>
      </details>
    </footer>
  );
}
