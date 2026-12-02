"use client";

import { useTypewriterProgress } from "@/hooks/use-typewriter-progress";

const lines = ["BUILDING", "BETTER", "EXPERIENCES."] as const;
const title = lines.join("");
const pauses = { 8: 180, 14: 180 } as const;

export function HeroTypewriterTitle() {
  const visibleCharacters = useTypewriterProgress(title, 75, 120, pauses);
  return (
    <h1
      aria-label="BUILDING BETTER EXPERIENCES."
      className="hero__title"
      id="hero-title"
    >
      {lines.map((line, lineIndex) => {
        const lineOffset = lines
          .slice(0, lineIndex)
          .reduce((offset, previousLine) => offset + previousLine.length, 0);
        const lineClassName = [
          "hero__title-line",
          lineIndex === 1 ? "hero__title-middle" : "",
          lineIndex === 2 ? "hero__title-accent" : "",
        ].filter(Boolean).join(" ");

        return (
          <span aria-hidden="true" className={lineClassName} key={line}>
            {Array.from(line, (character, index) => {
              const globalIndex = lineOffset + index;
              const isPeriod = character === ".";

              return (
                <span
                  className={`hero__title-character${globalIndex < visibleCharacters ? " is-visible" : ""}${isPeriod ? " hero__title-period" : ""}`}
                  key={`${character}-${index}`}
                >
                  {character}
                </span>
              );
            })}
          </span>
        );
      })}
    </h1>
  );
}
