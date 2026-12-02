"use client";

import { useEffect, useState } from "react";

const sections = [
  { id: "top", label: "TOP" },
  { id: "about", label: "ABOUT" },
  { id: "skills", label: "SKILL" },
  { id: "projects", label: "PROJECTS" },
  { id: "career", label: "CAREER" },
];

export function SectionNavigation() {
  const [activeSection, setActiveSection] = useState("top");

  useEffect(() => {
    const sectionElements = sections
      .map(({ id }) => document.getElementById(id))
      .filter((section): section is HTMLElement => section !== null);

    if (!("IntersectionObserver" in window)) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (window.scrollY < 64) {
          setActiveSection("top");
          return;
        }

        const visibleSections = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) =>
              Math.abs(a.boundingClientRect.top - window.innerHeight * 0.45) -
              Math.abs(b.boundingClientRect.top - window.innerHeight * 0.45),
          );

        if (visibleSections[0]) {
          setActiveSection(visibleSections[0].target.id);
        }
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0 },
    );

    sectionElements.forEach((section) => observer.observe(section));

    const syncPageEdges = () => {
      if (window.scrollY < 64) {
        setActiveSection("top");
      } else if (
        window.scrollY + window.innerHeight >=
        document.documentElement.scrollHeight - 2
      ) {
        setActiveSection("career");
      }
    };

    window.addEventListener("scroll", syncPageEdges, { passive: true });
    syncPageEdges();

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", syncPageEdges);
    };
  }, []);

  return (
    <nav aria-label="섹션 내비게이션" className="section-rail">
      <ol className="section-rail__list">
        {sections.map((section) => {
          const isActive = activeSection === section.id;

          return (
            <li key={section.id}>
              <a
                aria-current={isActive ? "location" : undefined}
                className={`section-rail__link${isActive ? " is-active" : ""}`}
                href={`#${section.id}`}
              >
                <span aria-hidden="true" className="section-rail__dot" />
                <span>{section.label}</span>
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
