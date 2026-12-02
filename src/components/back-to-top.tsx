"use client";

import { useReducedMotion } from "framer-motion";

export function BackToTop() {
  const prefersReducedMotion = useReducedMotion();

  function scrollToTop() {
    if (prefersReducedMotion) {
      window.scrollTo(0, 0);
      return;
    }

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <button
      aria-label="페이지 맨 위로 이동"
      className="back-to-top"
      onClick={scrollToTop}
      type="button"
    >
      <svg aria-hidden="true" viewBox="0 0 20 20" fill="none">
        <path d="M10 15V5M5.5 9.5 10 5l4.5 4.5" />
      </svg>
    </button>
  );
}
