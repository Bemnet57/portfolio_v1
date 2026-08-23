import { Users } from "lucide-react";
import Section from "../ui/Section";
import SectionTitle from "../ui/SectionTitle";
import { leadershipItems } from "../../data/misc";

export default function Leadership() {
  return (
    <Section id="leadership">
      <SectionTitle icon="Users" title="Leadership & Community" />
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {leadershipItems.map((item) => (
          <div key={item.title} className="flex gap-3">
            <Users size={16} className="mt-0.5 shrink-0 text-accent-light" />
            <div>
              <h3 className="text-sm font-semibold text-slate-100">{item.title}</h3>
              <p className="text-xs text-slate-400">{item.subtitle}</p>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
