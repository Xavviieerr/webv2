"use client";

import type { WelcomeTheme } from "../constants/landing-theme";
import { WelcomePhone } from "./welcome-phone";
import { WelcomeStoreBadges } from "./welcome-store-badges";

interface WelcomeDeviceStageProps {
  theme: WelcomeTheme;
}

/**
 * Desktop-only corner treatment: the phone mockup pinned to the bottom-right
 * with the store badges beneath it. Pointer events are disabled for the stage
 * so the artwork never blocks the page, but re-enabled for the badges.
 */
export function WelcomeDeviceStage({ theme }: WelcomeDeviceStageProps) {
  return (
    <div className="pointer-events-none absolute bottom-6 right-4 z-0 hidden w-[180px] flex-col items-end gap-3 md:flex lg:right-10 lg:w-[210px] xl:w-[230px]">
      <WelcomePhone theme={theme} />
      <WelcomeStoreBadges className="pointer-events-auto w-max justify-end" />
    </div>
  );
}
