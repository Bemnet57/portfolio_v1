import Section from "../ui/Section";
import SectionTitle from "../ui/SectionTitle";
import Card from "../ui/Card";
import Icon from "../ui/Icon";
import { skillGroups } from "../../data/skills";

export default function Skills() {
  return (
    <Section id="skills">
      <SectionTitle icon="Code2" title="Skills" action={{ label: "View all experiences", href: "#experience" }} />
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {skillGroups.map((group) => (
          <Card key={group.title}>
            <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-slate-100">
              <Icon name={group.icon} size={16} className="text-accent-light" />
              {group.title}
            </div>
            <p className="text-xs leading-relaxed text-slate-400">{group.items.join(", ")}</p>
          </Card>
        ))}
      </div>
    </Section>
  );
}
