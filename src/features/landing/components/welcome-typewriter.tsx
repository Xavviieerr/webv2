"use client";

import { useMemo } from "react";

import { cn } from "@/lib/utils";
import { useLanguageSwitch } from "@/features/shared";
import { WELCOME_PALETTE } from "../constants/landing-palette";
import type { WelcomeTheme } from "../constants/landing-theme";
import { WELCOME_TAGLINE_LINES } from "../constants/taglines";
import { useTypewriter } from "../hooks/use-typewriter";

interface WelcomeTypewriterProps {
  theme: WelcomeTheme;
}

/**
 * Hero banner above the wordmark: a line is typed out character by character
 * with a blinking caret, then erased and replaced by the next one.
 *
 * Each entry has an Urhobo and an English reading; only the one that matches
 * the active interface language is typed.
 */
export function WelcomeTypewriter({ theme }: WelcomeTypewriterProps) {
  const palette = WELCOME_PALETTE[theme];
  const { language } = useLanguageSwitch();

  const phrases = useMemo(
    () =>
      WELCOME_TAGLINE_LINES.map((line) =>
        language === "en" ? line.english : line.urhobo,
      ),
    [language],
  );

  const { text, prefersReducedMotion } = useTypewriter(phrases);

  return (
    <div className="flex min-h-[1.75rem] items-start justify-center text-center">
      <p
        className={cn(
          "max-w-[34rem] text-base font-semibold leading-snug tracking-[0.02em] sm:text-lg",
          palette.text,
        )}
      >
        {text}
        <span
          aria-hidden="true"
          className={cn(
            "ml-0.5 inline-block h-[1.05em] w-[2px] translate-y-[0.16em] bg-current align-middle",
            !prefersReducedMotion && "animate-pulse",
          )}
        />
      </p>
    </div>
  );
}
