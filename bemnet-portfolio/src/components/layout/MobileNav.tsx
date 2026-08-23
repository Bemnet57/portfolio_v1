import { useState } from "react";
import { Menu, X } from "lucide-react";
import { navItems } from "../../data/nav";
import Icon from "../ui/Icon";

interface MobileNavProps {
  active: string;
  onNavigate: (id: string) => void;
}

export default function MobileNav({ active, onNavigate }: MobileNavProps) {
  const [open, setOpen] = useState(false);

  const handleNavigate = (id: string) => {
    onNavigate(id);
    setOpen(false);
  };

  return (
    <div className="sticky top-0 z-40 flex items-center justify-between border-b border-base-700/50 bg-base-900/95 px-4 py-3 backdrop-blur lg:hidden">
      <span className="text-lg font-extrabold tracking-tight text-accent-light">BA</span>
      <button
        aria-label={open ? "Close menu" : "Open menu"}
        onClick={() => setOpen((v) => !v)}
        className="rounded-md p-2 text-slate-300 hover:bg-base-800"
      >
        {open ? <X size={20} /> : <Menu size={20} />}
      </button>

      {open && (
        <nav className="absolute left-0 right-0 top-full flex flex-col gap-1 border-b border-base-700/50 bg-base-900 p-3 shadow-xl">
          {navItems.map((item) => {
            const isActive = active === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNavigate(item.id)}
                className={`flex items-center gap-3 rounded-lg px-3 py-2 text-left text-sm font-medium transition-colors ${
                  isActive ? "bg-accent text-white" : "text-slate-300 hover:bg-base-800"
                }`}
              >
                <Icon name={item.icon} size={17} />
                {item.label}
              </button>
            );
          })}
        </nav>
      )}
    </div>
  );
}
