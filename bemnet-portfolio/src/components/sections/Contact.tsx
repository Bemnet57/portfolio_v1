import { Mail, Phone, MapPin, Github, Linkedin, Send } from "lucide-react";
import Section from "../ui/Section";
import SectionTitle from "../ui/SectionTitle";
import Button from "../ui/Button";

const CONTACT_EMAIL = "bemnet.asseged@example.com";

export default function Contact() {
  return (
    <Section id="contact">
      <SectionTitle icon="Send" title="Let's Connect" />
      <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <p className="max-w-sm text-sm leading-relaxed text-slate-400">
            I'm open to opportunities, collaborations, and interesting conversations.
          </p>

          <div className="mt-4 space-y-2 text-sm text-slate-300">
            <a href={`mailto:${CONTACT_EMAIL}`} className="flex items-center gap-2 hover:text-accent-light">
              <Mail size={15} className="text-accent-light" />
              {CONTACT_EMAIL}
            </a>
            <a href="tel:+251900000000" className="flex items-center gap-2 hover:text-accent-light">
              <Phone size={15} className="text-accent-light" />
              +251 9XX XXX XXX
            </a>
            <p className="flex items-center gap-2">
              <MapPin size={15} className="text-accent-light" />
              Addis Ababa, Ethiopia
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <Button variant="ghost" onClick={() => window.open("https://github.com/", "_blank")}>
            <Github size={16} /> GitHub
          </Button>
          <Button variant="ghost" onClick={() => window.open("https://linkedin.com/", "_blank")}>
            <Linkedin size={16} /> LinkedIn
          </Button>
          <Button onClick={() => (window.location.href = `mailto:${CONTACT_EMAIL}`)}>
            <Send size={16} /> Send Me a Message
          </Button>
        </div>
      </div>
    </Section>
  );
}
