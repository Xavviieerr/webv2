"use client";

import Image from "next/image";
import Link from "next/link";
import { useTranslation } from "react-i18next";

import { cn } from "@/lib/utils";
import { ComingSoonLabel } from "@/components/coming-soon/ComingSoonLabel";
import { WELCOME_PALETTE } from "../constants/landing-palette";
import type { WelcomeTheme } from "../constants/landing-theme";
import { WELCOME_CLASSES_HREF } from "../constants/navigation";
import { WelcomePhone } from "./welcome-phone";
import { WelcomeTypewriter } from "./welcome-typewriter";

interface WelcomeHeroProps {
  theme: WelcomeTheme;
}

const BUTTON_BASE =
  "inline-flex h-12 items-center justify-center rounded-[10px] px-8 text-[12px] font-semibold uppercase tracking-[0.16em] transition-colors focus-visible:outline-none focus-visible:ring-2";

/**
 * Centred hero: greeting, wordmark, tagline and the two primary calls to
 * action. The theme decides which wordmark variant is shown.
 */
export function WelcomeHero({ theme }: WelcomeHeroProps) {
  const { t } = useTranslation("common");
  const palette = WELCOME_PALETTE[theme];

  return (
    <section className="relative z-10 flex flex-1 flex-col items-center justify-center px-5 pb-8 pt-6 text-center sm:px-8 sm:pb-14">
      <h1 className="sr-only">
        Guọnọ — {t("revivingUrhobo")}. {t("connectingPeople")}.
      </h1>
      <WelcomeTypewriter theme={theme} />

      <div className="mt-3 flex flex-col items-center gap-2 sm:mt-4 sm:flex-row sm:items-end sm:gap-5">
        <Image
          src={palette.logo}
          alt="Guọnọ"
          width={387}
          height={109}
          priority
          className="h-11 w-auto sm:h-16 lg:h-20"
        />
        <span
          className={cn(
            "text-[10px] font-semibold uppercase tracking-[0.34em] sm:border-l sm:pb-1 sm:pl-5",
            palette.hairline,
            palette.text,
          )}
        >
          {t("welcomeTagline")}
        </span>
      </div>

      <div className="mt-10 flex w-full flex-col items-center justify-center gap-3 sm:flex-row">
        <Link
          href={WELCOME_CLASSES_HREF}
          className={cn(
            BUTTON_BASE,
            "w-full sm:w-auto",
            palette.accentButton,
          )}
        >
          {t("welcomeClasses")}
        </Link>
        <ComingSoonLabel
          actionLabel={t("utilityContributorCta")}
          teaser={t("contributorProgramDescription")}
          revealStatusOnInteraction
          className={cn(
            BUTTON_BASE,
            "w-full cursor-pointer shadow-sm sm:w-auto",
            palette.secondaryButton,
          )}
        />
      </div>

      {/* Mobile placement: the mockup sits in the flow instead of being pinned
          to the corner, where it would collide with the buttons. */}
      <div className="mt-10 w-36 md:hidden">
        <WelcomePhone theme={theme} />
      </div>
    </section>
  );
}
