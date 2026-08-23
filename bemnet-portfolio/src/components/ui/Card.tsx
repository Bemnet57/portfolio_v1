import type { ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  className?: string;
}

export default function Card({ children, className = "" }: CardProps) {
  return (
    <div
      className={`rounded-xl border border-base-700/60 bg-base-800/60 p-5 transition-colors duration-150 hover:border-accent-light/40 ${className}`}
    >
      {children}
    </div>
  );
}
