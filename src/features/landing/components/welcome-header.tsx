"use client";

import Link from "next/link";
import { useTranslation } from "react-i18next";

import { cn } from "@/lib/utils";
import { LanguageDropdown } from "@/features/shared";
import { WELCOME_PALETTE } from "../constants/landing-palette";
import type { WelcomeTheme } from "../constants/landing-theme";
import {
  WELCOME_ABOUT_HREF,
  WELCOME_DONATE_HREF,
  WELCOME_SIGN_UP_HREF,
} from "../constants/navigation";

interface WelcomeHeaderProps {
  theme: WelcomeTheme;
}

const LINK_CLASSES =
  "text-[11px] font-semibold uppercase tracking-[0.2em] transition-opacity hover:opacity-70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-0 focus-visible:rounded-sm";

/**
 * Landing-page header: the single About link on the left, language and the two
 * conversion actions on the right. Kept separate from the app's main header
 * because this page has no navigation menu of its own.
 */
export function WelcomeHeader({ theme }: WelcomeHeaderProps) {
  const { t } = useTranslation("common");
  const palette = WELCOME_PALETTE[theme];

  return (
    <header className="relative z-20 flex items-center justify-between gap-4 px-5 py-5 sm:px-8 lg:px-12">
      <Link
        href={WELCOME_ABOUT_HREF}
        className={cn(LINK_CLASSES, palette.text, palette.focusRing)}
      >
        {t("welcomeAbout")}
      </Link>

      <div className="flex items-center gap-2 sm:gap-4">
        <LanguageDropdown tone={theme} />

        <Link
          href={WELCOME_DONATE_HREF}
          className={cn(
            LINK_CLASSES,
            "hidden sm:inline-flex",
            palette.text,
            palette.focusRing,
          )}
        >
          {t("welcomeDonate")}
        </Link>

        <Link
          href={WELCOME_SIGN_UP_HREF}
          className={cn(
            "inline-flex h-10 items-center justify-center rounded-[10px] px-4 text-[11px] font-semibold uppercase tracking-[0.16em] transition-colors focus-visible:outline-none focus-visible:ring-2 sm:px-5",
            palette.navigationButton,
          )}
        >
          {t("welcomeGetStarted")}
        </Link>
      </div>
    </header>
  );
}
