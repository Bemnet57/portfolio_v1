import type { ButtonHTMLAttributes, ReactNode } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "outline" | "ghost";
  children: ReactNode;
}

const variants = {
  primary: "bg-accent text-white hover:bg-accent-dark shadow-glow",
  outline: "border border-base-700 text-slate-200 hover:border-accent-light hover:text-white",
  ghost: "bg-base-800 text-slate-200 hover:bg-base-700",
};

export default function Button({ variant = "primary", className = "", children, ...props }: ButtonProps) {
  return (
    <button
      className={`inline-flex items-center justify-center gap-2 rounded-lg px-5 py-2.5 text-sm font-medium transition-all duration-150 ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
