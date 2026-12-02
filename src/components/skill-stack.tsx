"use client";

import { useInView } from "framer-motion";
import { useRef } from "react";
import type { SkillGroup } from "@/data/portfolio";
import { Reveal } from "@/components/reveal";
import { TechnologyBadges } from "@/components/technology-badges";

type SkillStackProps = {
  groups: readonly SkillGroup[];
};

export function SkillStack({ groups }: SkillStackProps) {
  const listRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(listRef, {
    once: false,
    amount: 0.05,
    margin: "-24px 0px -24px 0px",
  });

  return (
    <div className="skill-list" ref={listRef}>
      {groups.map((group, index) => (
        <Reveal
          className={`skill-row${group.accent ? " skill-row--accent" : ""}`}
          delay={index * 0.08}
          key={group.englishLabel}
        >
          <div className="skill-row__label">
            <span>{group.englishLabel}</span>
            <h3>{group.label}</h3>
          </div>
          <p className="skill-row__description">{group.description}</p>
          <TechnologyBadges
            className="skill-row__items"
            technologies={group.skills}
            isInView={isInView}
            staggerDelay={0.12}
          />
        </Reveal>
      ))}
    </div>
  );
}
