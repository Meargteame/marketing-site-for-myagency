import type { SVGProps } from "react";

export function CheckIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" {...props}>
      <path
        d="M4 10.5l3.5 3.5L16 5.5"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ChevronDownIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" {...props}>
      <path
        d="M5 7.5l5 5 5-5"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ArrowRightIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" {...props}>
      <path
        d="M4 10h12m0 0l-5-5m5 5l-5 5"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function PhoneIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" {...props}>
      <path
        d="M6.5 3.5h-2a1.5 1.5 0 00-1.5 1.5c0 6.9 5.6 12.5 12.5 12.5a1.5 1.5 0 001.5-1.5v-2a1 1 0 00-.8-1l-2.6-.5a1 1 0 00-1 .5l-.6 1a9.5 9.5 0 01-4-4l1-.6a1 1 0 00.5-1L8.5 4.3a1 1 0 00-1-.8z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Groundwork Leads mark — ground strata with a lead rising up. */
export function LogoMark(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 48 48" fill="none" aria-hidden="true" {...props}>
      <rect x="6" y="36" width="36" height="5" rx="2.5" fill="currentColor" />
      <rect x="10" y="28" width="28" height="5" rx="2.5" fill="currentColor" />
      <rect x="14" y="20" width="20" height="5" rx="2.5" fill="currentColor" />
      <path d="M24 4 L34 16 L28.5 16 L28.5 22 L19.5 22 L19.5 16 L14 16 Z" fill="currentColor" />
    </svg>
  );
}
