import Section from "../ui/Section";
import SectionTitle from "../ui/SectionTitle";
import { experienceItems } from "../../data/experience";

export default function Experience() {
  return (
    <Section id="experience">
      <SectionTitle icon="Briefcase" title="Experience" />
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {experienceItems.map((item) => (
          <div key={item.role + item.company} className="border-l-2 border-accent/50 pl-4">
            <span
              className={`-ml-[21px] mb-2 inline-block h-2.5 w-2.5 rounded-full ${
                item.current ? "animate-pulse bg-accent-light" : "bg-accent/70"
              }`}
              aria-hidden="true"
            />
            <h3 className="text-sm font-semibold text-slate-100">{item.role}</h3>
            <p className="text-sm text-slate-300">{item.company}</p>
            <p className="mb-2 text-xs text-slate-500">{item.period}</p>
            <p className="text-xs leading-relaxed text-slate-400">{item.description}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}
