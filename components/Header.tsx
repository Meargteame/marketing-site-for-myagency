import { Logo } from "./ui/Logo";
import { config, header } from "@/lib/content";

/** Plain bar over the hero: wordmark, three links, the phone number. */
export function Header() {
  return (
    <header className="frame absolute inset-x-0 top-0 z-40 flex h-[72px] items-center justify-between gap-6 text-ink">
      <a href="#top" aria-label="Groundwork Leads, back to top" className="shrink-0">
        <Logo />
      </a>
      <nav aria-label="Main" className="flex items-center gap-7 text-body font-medium">
        {header.links.map((l) => (
          <a
            key={l.href}
            href={l.href}
            className="hidden decoration-2 underline-offset-4 hover:underline md:inline"
          >
            {l.label}
          </a>
        ))}
        {config.phoneHref && (
          <a
            href={`tel:${config.phoneHref}`}
            className="hidden decoration-2 underline-offset-4 hover:underline sm:inline"
            aria-label={`${header.callLabel}: ${config.phoneDisplay}`}
          >
            {config.phoneDisplay}
          </a>
        )}
      </nav>
    </header>
  );
}
