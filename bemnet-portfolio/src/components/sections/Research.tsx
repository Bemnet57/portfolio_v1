import { CheckCircle2 } from "lucide-react";
import Section from "../ui/Section";
import SectionTitle from "../ui/SectionTitle";
import Card from "../ui/Card";
import Icon from "../ui/Icon";
import { researchInterests, currentlyItems } from "../../data/misc";

export default function Research() {
  return (
    <Section id="research">
      <SectionTitle icon="FlaskConical" title="Research & Interests" />
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_auto]">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {researchInterests.map((item) => (
            <Card key={item.title}>
              <Icon name={item.icon} size={22} className="mb-3 text-accent-light" />
              <h3 className="mb-1 text-sm font-semibold text-slate-100">{item.title}</h3>
              <p className="text-xs leading-relaxed text-slate-400">{item.description}</p>
            </Card>
          ))}
        </div>

        <div className="rounded-xl border border-base-700/60 bg-base-800/60 p-5 lg:w-64">
          <h3 className="mb-3 text-sm font-semibold text-slate-100">Currently</h3>
          <ul className="space-y-3">
            {currentlyItems.map((item) => (
              <li key={item.text} className="flex items-start gap-2 text-xs leading-relaxed text-slate-300">
                <CheckCircle2 size={15} className="mt-0.5 shrink-0 text-accent-light" />
                {item.text}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
