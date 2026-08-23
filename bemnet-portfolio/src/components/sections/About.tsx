import { MapPin, GraduationCap, Briefcase, Rocket } from "lucide-react";
import Section from "../ui/Section";
import SectionTitle from "../ui/SectionTitle";

const facts = [
  { icon: MapPin, text: "Located in Addis Ababa, Ethiopia" },
  { icon: GraduationCap, text: "4th Year, Software Engineering" },
  { icon: Briefcase, text: "Open to Internships & Opportunities" },
  { icon: Rocket, text: "Let's build something impactful!" },
];

export default function About() {
  return (
    <Section id="about">
      <SectionTitle icon="User" title="About Me" />
      <div className="grid grid-cols-1 gap-8 sm:grid-cols-[auto_1fr] sm:gap-10">
        <div className="flex justify-center sm:justify-start">
          <div className="h-28 w-28 overflow-hidden rounded-full border-2 border-accent-light/60 shadow-glow sm:h-32 sm:w-32">
            <img
              src="/images/profile.svg"
              alt="Portrait of Bemnet Asseged"
              className="h-full w-full object-cover"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          <div className="space-y-4 text-sm leading-relaxed text-slate-400">
            <p>
              I'm a Software Engineering student with a strong foundation in backend development,
              databases, and cloud technologies. I enjoy building robust applications and exploring the
              frontiers of quantum computing, AI, and robotics.
            </p>
            <p>
              My goal is to become a researcher and engineer who contributes to meaningful innovations that
              empower communities and shape the future.
            </p>
          </div>

          <ul className="space-y-3">
            {facts.map(({ icon: FactIcon, text }) => (
              <li key={text} className="flex items-center gap-3 text-sm text-slate-300">
                <FactIcon size={16} className="shrink-0 text-accent-light" />
                {text}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
