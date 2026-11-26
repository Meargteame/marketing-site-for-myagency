import type { ReactNode } from "react";

/** Max-width page gutter wrapper. Mobile-first side padding. */
export function Container({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`mx-auto w-full max-w-[1120px] px-5 sm:px-8 ${className}`}>
      {children}
    </div>
  );
}
