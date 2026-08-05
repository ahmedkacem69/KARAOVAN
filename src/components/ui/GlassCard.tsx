import type { ReactNode } from "react";

export default function GlassCard({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`glass rounded-2xl transition-all duration-500 hover:border-or/40 hover:shadow-[0_20px_60px_-20px_rgba(31,217,250,0.35)] ${className}`}
    >
      {children}
    </div>
  );
}
