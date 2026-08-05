import type { CSSProperties, ReactNode } from "react";

/**
 * Animation d'entrée en CSS pur (voir .animate-rise dans globals.css).
 * L'opacité n'est jamais mise à 0 : le contenu est visible dès le
 * premier rendu HTML, avant même que React n'hydrate la page.
 */
export default function Reveal({
  children,
  delay = 0,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const style: CSSProperties = delay ? { animationDelay: `${delay}s` } : {};
  return (
    <div className={`animate-rise ${className}`} style={style}>
      {children}
    </div>
  );
}
