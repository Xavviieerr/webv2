"use client";

import { useTranslation } from "react-i18next";
import { ComingSoonLabel } from "@/components/coming-soon/ComingSoonLabel";
import { LanguageSegmented } from "@/features/shared";

/**
 * Thin band above the main navigation. Carries the contributor invitation and
 * the language control, keeping both out of the primary navigation row.
 */
export function UtilityBar() {
  const { t } = useTranslation("common");

  return (
    <div className="w-full bg-[#02474F] text-white">
      <div className="mx-auto flex h-10 w-full max-w-[1700px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <div className="flex min-w-0 items-center gap-4">
          <p className="hidden truncate text-[13px] text-white/70 sm:block">
            {t("utilityContributorTitle")}
          </p>
          <span
            aria-hidden
            className="hidden h-4 w-px shrink-0 bg-white/20 sm:block"
          />
          <ComingSoonLabel
            actionLabel={t("utilityContributorCta")}
            actionClassName="normal-case tracking-normal"
            teaser={t("contributorProgramDescription")}
            revealStatusOnInteraction
            className="whitespace-nowrap border-white/15 bg-white/5 px-3 py-1.5 text-[11px] text-white/70 opacity-80 focus-visible:ring-white/40"
          />
        </div>

        <LanguageSegmented className="shrink-0" />
      </div>
    </div>
  );
}
