import { Github, Linkedin, Mail } from "lucide-react";
import { navItems } from "../../data/nav";
import Icon from "../ui/Icon";

interface SidebarProps {
  active: string;
  onNavigate: (id: string) => void;
}

/**
 * Fixed left sidebar shown on lg+ screens. Mirrors the design's
 * dark rail with logo, nav links, and social icons pinned to the bottom.
 */
export default function Sidebar({ active, onNavigate }: SidebarProps) {
  return (
    <aside className="fixed inset-y-0 left-0 z-40 hidden w-56 flex-col border-r border-base-700/50 bg-base-900 px-4 py-6 lg:flex">
      <div className="mb-8 flex items-center gap-2 px-2">
        <span className="text-xl font-extrabold tracking-tight text-accent-light">BA</span>
      </div>

      <nav className="flex-1 space-y-1">
        {navItems.map((item) => {
          const isActive = active === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={`flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                isActive
                  ? "bg-accent text-white shadow-glow"
                  : "text-slate-400 hover:bg-base-800 hover:text-slate-100"
              }`}
            >
              <Icon name={item.icon} size={17} />
              {item.label}
            </button>
          );
        })}
      </nav>

      <div className="flex items-center gap-3 border-t border-base-700/50 px-2 pt-4">
        <a
          href="https://github.com/"
          target="_blank"
          rel="noreferrer"
          aria-label="GitHub"
          className="text-slate-400 transition-colors hover:text-white"
        >
          <Github size={18} />
        </a>
        <a
          href="https://linkedin.com/"
          target="_blank"
          rel="noreferrer"
          aria-label="LinkedIn"
          className="text-slate-400 transition-colors hover:text-white"
        >
          <Linkedin size={18} />
        </a>
        <a
          href="mailto:bemnet.asseged@example.com"
          aria-label="Email"
          className="text-slate-400 transition-colors hover:text-white"
        >
          <Mail size={18} />
        </a>
      </div>
    </aside>
  );
}
