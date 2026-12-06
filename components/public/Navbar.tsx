"use client";

import { BriefcaseBusiness, Code2, House, Mail, UserRound } from "lucide-react";
import { useEffect, useState } from "react";
import { ThemeToggle } from "@/components/shared/ThemeToggle";

const links = [
  { label: "Home", id: "home" },
  { label: "About", id: "about" },
  { label: "Education", id: "education" },
  { label: "Skills", id: "skills" },
  { label: "Projects", id: "projects" },
  { label: "Achievements", id: "achievements" },
  { label: "Contact", id: "contact" },
];

const mobileDockLinks = [
  { label: "Home", id: "home", icon: House },
  { label: "About", id: "about", icon: UserRound },
  { label: "Skills", id: "skills", icon: Code2 },
  { label: "Projects", id: "projects", icon: BriefcaseBusiness },
  { label: "Contact", id: "contact", icon: Mail },
];

export function Navbar() {
  const [activeSection, setActiveSection] = useState("home");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    function updateScrolledState() {
      setScrolled(window.scrollY > 24);
    }

    updateScrolledState();
    window.addEventListener("scroll", updateScrolledState, { passive: true });
    return () => window.removeEventListener("scroll", updateScrolledState);
  }, []);

  useEffect(() => {
    const sections = links
      .map(({ id }) => document.getElementById(id))
      .filter((section): section is HTMLElement => section !== null);

    let frame = 0;
    function updateActiveSection() {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        const activationLine = window.innerHeight * 0.35;
        const currentSection = [...sections]
          .reverse()
          .find(
            (section) => section.getBoundingClientRect().top <= activationLine,
          );
        const nextSection = currentSection?.id ?? "home";
        setActiveSection((current) =>
          current === nextSection ? current : nextSection,
        );
        frame = 0;
      });
    }

    updateActiveSection();
    window.addEventListener("scroll", updateActiveSection, { passive: true });
    window.addEventListener("resize", updateActiveSection);
    return () => {
      window.removeEventListener("scroll", updateActiveSection);
      window.removeEventListener("resize", updateActiveSection);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  function selectSection(id: string) {
    setActiveSection(id);
  }

  return (
    <>
      <header
        className={`sticky top-0 z-50 border-b border-transparent bg-transparent backdrop-blur-xl transition-colors duration-300 lg:border-b ${
          scrolled
            ? "lg:border-transparent lg:bg-white/45 dark:lg:bg-slate-950/45"
            : "lg:border-slate-200/80 lg:bg-white/90 dark:lg:border-slate-800 dark:lg:bg-slate-950/90"
        }`}
      >
        <nav
          aria-label="Main navigation"
          className="mx-auto flex min-h-[4.5rem] max-w-6xl items-center justify-between gap-4 px-5 sm:px-8"
        >
          <a
            aria-label="Muskan Kumari home"
            className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-blue-600 text-sm font-bold tracking-tight text-white shadow-md shadow-blue-600/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
            href="#home"
          >
            MK
          </a>

          <div className="hidden items-center gap-1 lg:flex">
            {links.map((link) => (
              <a
                aria-current={
                  activeSection === link.id ? "location" : undefined
                }
                className={`rounded-full px-3 py-2 text-sm font-medium transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 ${
                  activeSection === link.id
                    ? "bg-blue-50 text-blue-700 dark:bg-blue-950 dark:text-blue-300"
                    : "text-slate-600 hover:bg-slate-100 hover:text-slate-950 dark:text-slate-300 dark:hover:bg-slate-900 dark:hover:text-white"
                }`}
                href={`#${link.id}`}
                key={link.id}
                onClick={() => selectSection(link.id)}
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <a
              className="hidden min-h-11 items-center justify-center rounded-full bg-blue-600 px-5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 lg:inline-flex"
              href="#contact"
            >
              Hire Me
            </a>
            <ThemeToggle />
          </div>
        </nav>
      </header>
      <nav
        aria-label="Quick navigation"
        className="fixed inset-x-0 bottom-0 z-50 border-t border-slate-200 bg-white/95 pb-[env(safe-area-inset-bottom)] shadow-[0_-8px_24px_rgba(15,23,42,0.08)] backdrop-blur-xl lg:hidden dark:border-slate-800 dark:bg-slate-950/95"
      >
        <div className="mx-auto grid max-w-lg grid-cols-5">
          {mobileDockLinks.map(({ label, id, icon: Icon }) => (
            <a
              aria-current={activeSection === id ? "location" : undefined}
              className={`focus-visible:outline-inset flex min-h-20 flex-col items-center justify-center gap-1 px-1 text-xs font-medium transition focus-visible:outline-2 focus-visible:outline-blue-600 ${
                activeSection === id
                  ? "text-blue-700 dark:text-blue-300"
                  : "text-slate-600 hover:text-blue-700 dark:text-slate-300 dark:hover:text-blue-300"
              }`}
              href={`#${id}`}
              key={id}
              onClick={() => selectSection(id)}
            >
              <Icon aria-hidden="true" size={22} strokeWidth={2} />
              <span>{label}</span>
            </a>
          ))}
        </div>
      </nav>
    </>
  );
}
