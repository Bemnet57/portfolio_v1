import Section from "../ui/Section";
import SectionTitle from "../ui/SectionTitle";
import { educationItems } from "../../data/misc";

export default function Education() {
  return (
    <Section id="education">
      <SectionTitle icon="GraduationCap" title="Education & Certifications" />
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {educationItems.map((item) => (
          <div key={item.title} className="flex gap-3">
            <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-accent" aria-hidden="true" />
            <div>
              <h3 className="text-sm font-semibold text-slate-100">{item.title}</h3>
              <p className="text-xs text-slate-400">{item.subtitle}</p>
              {item.meta && <p className="text-xs text-slate-500">{item.meta}</p>}
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
