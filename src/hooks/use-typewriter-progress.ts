"use client";

import { useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

type PauseAfter = Readonly<Record<number, number>>;

const noPauses: PauseAfter = {};

export function useTypewriterProgress(
  text: string,
  characterDelay: number,
  initialDelay = 120,
  pauseAfter: PauseAfter = noPauses,
) {
  const prefersReducedMotion = useReducedMotion();
  const [visibleCharacters, setVisibleCharacters] = useState(0);
  const characterIndex = useRef(0);

  useEffect(() => {
    if (prefersReducedMotion !== false) {
      return;
    }

    let timeoutId: number;

    const revealNextCharacter = () => {
      characterIndex.current += 1;
      setVisibleCharacters(characterIndex.current);

      if (characterIndex.current < text.length) {
        const pause = pauseAfter[characterIndex.current] ?? 0;
        timeoutId = window.setTimeout(
          revealNextCharacter,
          characterDelay + pause,
        );
      }
    };

    timeoutId = window.setTimeout(revealNextCharacter, initialDelay);

    return () => window.clearTimeout(timeoutId);
  }, [characterDelay, initialDelay, pauseAfter, prefersReducedMotion, text]);

  return prefersReducedMotion ? text.length : visibleCharacters;
}
