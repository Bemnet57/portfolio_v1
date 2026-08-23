import Section from "../ui/Section";
import SectionTitle from "../ui/SectionTitle";
import Badge from "../ui/Badge";
import { projectItems } from "../../data/projects";

export default function Projects() {
  return (
    <Section id="projects">
      <SectionTitle icon="FolderKanban" title="Featured Projects" action={{ label: "View all projects", href: "#projects" }} />
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
        {projectItems.map((project) => (
          <div
            key={project.title}
            className="overflow-hidden rounded-xl border border-base-700/60 bg-base-800/60 transition-colors hover:border-accent-light/40"
          >
            <div className={`h-28 w-full bg-gradient-to-br ${project.gradient}`} aria-hidden="true" />
            <div className="p-4">
              <h3 className="mb-1 text-sm font-semibold text-slate-100">{project.title}</h3>
              <p className="mb-3 text-xs leading-relaxed text-slate-400">{project.description}</p>
              <div className="flex flex-wrap gap-1.5">
                {project.tags.map((tag) => (
                  <Badge key={tag}>{tag}</Badge>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
