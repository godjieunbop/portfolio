"use client";

import { useTypewriterProgress } from "@/hooks/use-typewriter-progress";

const wordmark = "Jieun's Portfolio.";

export function TypewriterWordmark() {
  const visibleCharacters = useTypewriterProgress(wordmark, 85);

  return (
    <span aria-hidden="true" className="wordmark__symbol">
      <span className="wordmark__typed">
        {Array.from(wordmark, (character, index) => (
          <span
            className={`wordmark__character${index < visibleCharacters ? " is-visible" : ""}${character === "." ? " wordmark__period" : ""}`}
            key={`${character}-${index}`}
          >
            {character}
          </span>
        ))}
      </span>
    </span>
  );
}
