import Link from "next/link";
import type { ReactNode } from "react";

type Variant = "gold" | "outline" | "ghost";

// btn-premium-hover : survol en CSS natif pur (transform + box-shadow + filter),
// aucune dépendance à React/JS — voir globals.css.
const baseClasses =
  "btn-premium-hover inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm font-bold tracking-wide whitespace-nowrap cursor-pointer";

const variantClasses: Record<Variant, string> = {
  gold: "glow-ring bg-gradient-to-r from-or-fonce via-or to-or-clair text-blanc [text-shadow:0_1px_4px_rgba(5,6,26,0.6)]",
  outline: "border border-or/40 text-blanc hover:border-or hover:bg-or/10",
  ghost: "text-blanc-soft hover:text-or",
};

export default function Button({
  href,
  children,
  variant = "gold",
  className = "",
  external = false,
  icon,
  trailingIcon,
  onClick,
}: {
  href: string;
  children: ReactNode;
  variant?: Variant;
  className?: string;
  external?: boolean;
  icon?: ReactNode;
  trailingIcon?: ReactNode;
  onClick?: () => void;
}) {
  return (
    <Link
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      onClick={onClick}
      className={`${baseClasses} ${variantClasses[variant]} ${className}`}
    >
      {icon}
      {children}
      {trailingIcon}
    </Link>
  );
}
