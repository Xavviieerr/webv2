"use client";

import { useEffect, useState } from "react";

const TYPE_INTERVAL_MS = 70;
const DELETE_INTERVAL_MS = 30;
const HOLD_INTERVAL_MS = 2000;
const GAP_INTERVAL_MS = 400;

type TypewriterPhase = "typing" | "holding" | "deleting";

interface UseTypewriterResult {
  /** Currently visible characters. Empty on the server render. */
  text: string;
  /** Index of the line being typed, useful for the matching translation. */
  index: number;
  /** True when the visitor asked for reduced motion; no animation runs. */
  prefersReducedMotion: boolean;
}

/**
 * Types a list of phrases one character at a time, holds each one briefly and
 * then erases it before moving on.
 *
 * The initial value is empty so server and client markup agree; the animation
 * starts after mount. Visitors who prefer reduced motion see the first phrase
 * in full with no movement.
 */
export function useTypewriter(
  phrases: readonly string[],
): UseTypewriterResult {
  const [text, setText] = useState("");
  const [index, setIndex] = useState(0);
  const [phase, setPhase] = useState<TypewriterPhase>("typing");
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    if (typeof window.matchMedia !== "function") return;

    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReducedMotion(query.matches);

    const handleChange = () => setPrefersReducedMotion(query.matches);
    query.addEventListener("change", handleChange);

    return () => query.removeEventListener("change", handleChange);
  }, []);

  // Restart from the beginning whenever the caller swaps in a new set of
  // phrases (for example after the interface language changes).
  useEffect(() => {
    setText("");
    setIndex(0);
    setPhase("typing");
  }, [phrases]);

  useEffect(() => {
    if (prefersReducedMotion) {
      setText(phrases[0] ?? "");
      return;
    }

    const phrase = phrases[index];
    if (!phrase) return;

    if (phase === "typing") {
      if (text.length < phrase.length) {
        const timer = window.setTimeout(
          () => setText(phrase.slice(0, text.length + 1)),
          TYPE_INTERVAL_MS,
        );
        return () => window.clearTimeout(timer);
      }

      const timer = window.setTimeout(
        () => setPhase("holding"),
        TYPE_INTERVAL_MS,
      );
      return () => window.clearTimeout(timer);
    }

    if (phase === "holding") {
      const timer = window.setTimeout(
        () => setPhase("deleting"),
        HOLD_INTERVAL_MS,
      );
      return () => window.clearTimeout(timer);
    }

    if (text.length > 0) {
      const timer = window.setTimeout(
        () => setText(phrase.slice(0, text.length - 1)),
        DELETE_INTERVAL_MS,
      );
      return () => window.clearTimeout(timer);
    }

    const timer = window.setTimeout(() => {
      setIndex((current) => (current + 1) % phrases.length);
      setPhase("typing");
    }, GAP_INTERVAL_MS);

    return () => window.clearTimeout(timer);
  }, [index, phase, phrases, prefersReducedMotion, text]);

  return { text, index, prefersReducedMotion };
}
