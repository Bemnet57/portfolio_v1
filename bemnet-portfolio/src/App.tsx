import { useEffect, useRef, useState } from "react";
import Sidebar from "./components/layout/Sidebar";
import MobileNav from "./components/layout/MobileNav";
import Footer from "./components/layout/Footer";
import Hero from "./components/sections/Hero";
import About from "./components/sections/About";
import Skills from "./components/sections/Skills";
import Experience from "./components/sections/Experience";
import Projects from "./components/sections/Projects";
import Research from "./components/sections/Research";
import Education from "./components/sections/Education";
import Leadership from "./components/sections/Leadership";
import Contact from "./components/sections/Contact";
import { navItems } from "./data/nav";

export default function App() {
  const [active, setActive] = useState("home");
  const isClickScrolling = useRef(false);

  const handleNavigate = (id: string) => {
    isClickScrolling.current = true;
    setActive(id);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    // Release the scroll-spy lock once the smooth scroll has settled.
    window.setTimeout(() => {
      isClickScrolling.current = false;
    }, 700);
  };

  // Scroll-spy: highlight the nav item for whichever section is in view.
  useEffect(() => {
    const sections = navItems
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => el !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        if (isClickScrolling.current) return;
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target.id) setActive(visible.target.id);
      },
      { rootMargin: "-40% 0px -50% 0px", threshold: [0, 0.25, 0.5, 0.75, 1] }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-base-950">
      <Sidebar active={active} onNavigate={handleNavigate} />
      <MobileNav active={active} onNavigate={handleNavigate} />

      <div className="lg:pl-56">
        <main className="mx-auto flex max-w-6xl flex-col gap-6 p-4 sm:p-6 lg:p-8">
          <Hero />
          <About />
          <Skills />
          <Experience />
          <Projects />
          <Research />
          <Education />
          <Leadership />
          <Contact />
        </main>
        <Footer />
      </div>
    </div>
  );
}
