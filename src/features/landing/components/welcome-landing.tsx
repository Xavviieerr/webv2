"use client";

import { useInitTranslation } from "@/hooks";
import { cn } from "@/lib/utils";
import { WELCOME_PALETTE } from "../constants/landing-palette";
import { useWelcomeTheme } from "../hooks/use-welcome-theme";
import { WelcomeDeviceStage } from "./welcome-device-stage";
import { WelcomeFooter } from "./welcome-footer";
import { WelcomeHeader } from "./welcome-header";
import { WelcomeHero } from "./welcome-hero";

/**
 * Image-driven entry page rendered at `/`.
 *
 * Deliberately independent of the `(main)` layout: it brings its own header,
 * footer and colour treatment, and only composes the landing feature's parts.
 */
export function WelcomeLanding() {
  useInitTranslation();
  const { theme, toggleTheme } = useWelcomeTheme();
  const palette = WELCOME_PALETTE[theme];

  return (
    <main
      className={cn(
        "relative flex min-h-svh w-full flex-col overflow-hidden transition-colors duration-300",
        palette.page,
        palette.text,
      )}
    >
      <WelcomeHeader theme={theme} />
      <WelcomeDeviceStage theme={theme} />
      <WelcomeHero theme={theme} />
      <WelcomeFooter theme={theme} onToggleTheme={toggleTheme} />
    </main>
  );
}
