"use client";

import type { WelcomeTheme } from "../constants/landing-theme";
import { WelcomePhone } from "./welcome-phone";
import { WelcomeStoreBadges } from "./welcome-store-badges";

interface WelcomeDeviceStageProps {
  theme: WelcomeTheme;
}

/**
 * Desktop-only corner treatment: the phone mockup pinned to the bottom-right
 * with the store badges beneath it.
 *
 * The stage sits above the hero so the badges stay clickable, while
 * `pointer-events-none` keeps the artwork itself from swallowing clicks on the
 * page behind it. Only the badges opt back into pointer events.
 */
export function WelcomeDeviceStage({ theme }: WelcomeDeviceStageProps) {
  return (
    <div className="pointer-events-none absolute bottom-6 right-4 z-20 hidden w-[180px] flex-col items-end gap-3 md:flex lg:right-10 lg:w-[210px] xl:w-[230px]">
      <WelcomePhone theme={theme} />
      <WelcomeStoreBadges className="pointer-events-auto w-max justify-end" />
    </div>
  );
}
