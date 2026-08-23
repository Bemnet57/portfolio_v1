import { ArrowRight, Download } from "lucide-react";
import Button from "../ui/Button";

export default function Hero() {
  return (
    <section id="home" className="scroll-mt-6 overflow-hidden rounded-2xl border border-base-700/60 bg-base-900/60">
      <div className="grid grid-cols-1 items-center gap-8 p-6 sm:p-10 lg:grid-cols-2">
        <div>
          <p className="text-lg text-slate-300">Hi, I'm</p>
          <h1 className="mt-1 bg-gradient-to-r from-accent-light to-accent bg-clip-text text-4xl font-extrabold tracking-tight text-transparent sm:text-5xl">
            Bemnet Asseged
          </h1>
          <p className="mt-4 text-sm font-medium text-slate-300 sm:text-base">
            Software Engineer | Research Enthusiast |{" "}
            <span className="text-slate-200">Quantum Computing &amp; Emerging Technologies</span>
          </p>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-slate-400">
            I build scalable software systems and explore emerging technologies. Passionate about using
            technology to solve real-world problems and conducting impactful research.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <Button
              onClick={() => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })}
            >
              View My Work <ArrowRight size={16} />
            </Button>
            <Button variant="outline" onClick={() => window.open("/resume.pdf", "_blank")}>
              Download CV <Download size={16} />
            </Button>
          </div>
        </div>

        {/* Starfield / orbit illustration, matching the design's right-side visual */}
        <div className="relative flex h-56 items-center justify-center sm:h-72">
          <svg viewBox="0 0 400 260" className="h-full w-full" aria-hidden="true">
            <defs>
              <radialGradient id="star-glow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#e9d5ff" stopOpacity="1" />
                <stop offset="45%" stopColor="#a78bfa" stopOpacity="0.6" />
                <stop offset="100%" stopColor="#a78bfa" stopOpacity="0" />
              </radialGradient>
            </defs>
            <ellipse
              cx="200"
              cy="130"
              rx="150"
              ry="55"
              fill="none"
              stroke="#7c5cfc"
              strokeOpacity="0.5"
              strokeWidth="1"
            />
            <ellipse
              cx="200"
              cy="130"
              rx="110"
              ry="90"
              fill="none"
              stroke="#7c5cfc"
              strokeOpacity="0.35"
              strokeWidth="1"
              transform="rotate(30 200 130)"
            />
            <circle cx="200" cy="130" r="55" fill="url(#star-glow)" />
            <circle cx="200" cy="130" r="10" fill="#f5f3ff" />
            {[
              [60, 40],
              [340, 60],
              [80, 210],
              [330, 200],
              [370, 120],
              [30, 130],
            ].map(([cx, cy], i) => (
              <circle key={i} cx={cx} cy={cy} r={i % 2 === 0 ? 2 : 1.4} fill="#e9d5ff" opacity={0.8} />
            ))}
          </svg>
        </div>
      </div>
    </section>
  );
}
