/** Wordmark lockup: the stacked-ground mark and the name in the display face. */
export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      <svg viewBox="0 0 48 48" fill="none" aria-hidden="true" className="h-7 w-7 shrink-0">
        <rect x="6" y="36" width="36" height="5" rx="2.5" fill="currentColor" />
        <rect x="10" y="28" width="28" height="5" rx="2.5" fill="currentColor" />
        <rect x="14" y="20" width="20" height="5" rx="2.5" fill="currentColor" />
        <path d="M24 4 L34 16 L28.5 16 L28.5 22 L19.5 22 L19.5 16 L14 16 Z" fill="currentColor" />
      </svg>
      <span className="font-display text-[20px] font-black leading-none tracking-[-0.03em]">
        Groundwork Leads
      </span>
    </span>
  );
}
