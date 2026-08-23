interface BadgeProps {
  children: string;
}

export default function Badge({ children }: BadgeProps) {
  return (
    <span className="rounded-md bg-base-700/70 px-2 py-1 text-[11px] font-medium text-slate-300">
      {children}
    </span>
  );
}
