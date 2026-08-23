import type { ReactNode } from "react";

interface SectionProps {
  id: string;
  children: ReactNode;
  className?: string;
}

/**
 * Shared panel wrapper: rounded card, subtle border, dark surface.
 * Every content section on the page sits inside one of these.
 */
export default function Section({ id, children, className = "" }: SectionProps) {
  return (
    <section
      id={id}
      className={`scroll-mt-6 rounded-2xl border border-base-700/60 bg-base-900/60 p-6 sm:p-8 ${className}`}
    >
      {children}
    </section>
  );
}
