import Link from "next/link";
import type { ReactNode } from "react";

type Variant = "primary" | "secondary" | "link";

type BaseProps = {
  variant?: Variant;
  children: ReactNode;
  className?: string;
};

type AnchorProps = BaseProps & {
  href: string;
  external?: boolean;
  onClick?: never;
  type?: never;
};

type ButtonProps = BaseProps & {
  href?: never;
  type?: "button" | "submit";
  onClick?: () => void;
  disabled?: boolean;
};

// Flat, square buttons built from the shared .btn styles in globals.css
const variants: Record<Variant, string> = {
  primary: "btn btn-accent",
  secondary: "btn btn-soil",
  link: "link font-medium",
};

export function Button(props: AnchorProps | ButtonProps) {
  const { variant = "primary", children, className = "" } = props;
  const classes = `${variants[variant]} ${className}`;

  if ("href" in props && props.href !== undefined) {
    const { href, external } = props;
    if (external || href.startsWith("http") || href.startsWith("tel:") || href.startsWith("#")) {
      return (
        <a
          href={href}
          className={classes}
          {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        >
          {children}
        </a>
      );
    }
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  const { type = "button", onClick, disabled } = props as ButtonProps;
  return (
    <button type={type} onClick={onClick} disabled={disabled} className={classes}>
      {children}
    </button>
  );
}
