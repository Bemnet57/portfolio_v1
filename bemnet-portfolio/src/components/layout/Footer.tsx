import { ArrowUp } from "lucide-react";

export default function Footer() {
  return (
    <footer className="relative border-t border-base-700/50 py-6 text-center text-xs text-slate-500">
      © {new Date().getFullYear()} Bemnet Asseged. Built with React &amp; Tailwind CSS.
      <a
        href="#home"
        aria-label="Back to top"
        className="absolute right-6 top-1/2 -translate-y-1/2 rounded-full bg-base-800 p-2 text-slate-300 transition-colors hover:bg-accent hover:text-white"
      >
        <ArrowUp size={16} />
      </a>
    </footer>
  );
}
