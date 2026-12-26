"use client";

import React from "react";
import { useTranslation } from "react-i18next";
import { ComingSoonLabel } from "@/components/coming-soon/ComingSoonLabel";

export default function NewSubHeading() {
  const { t } = useTranslation("common");

  return (
    <div className="w-full bg-primary">
      <div className="flex items-center justify-between gap-2 sm:gap-4 px-3 py-2 sm:px-4 sm:py-2.5 lg:px-6 max-w-[1700px] mx-auto">
        {/* Left: text + link - secondary (cream) color */}
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs sm:text-sm text-secondary min-w-0">
          <span>Know Urhobo? Help document it.</span>
          <ComingSoonLabel
            actionLabel={t("utilityContributorCta")}
            actionClassName="normal-case tracking-normal"
            teaser={t("contributorProgramDescription")}
            className="border-secondary/30 bg-transparent px-2 py-0.5 text-[11px] normal-case tracking-normal text-secondary focus-visible:ring-secondary/50"
          />
        </div>
      </div>
    </div>
  );
}
