"use client";

import { useTranslation } from "react-i18next";
import { IconBook2 } from "@tabler/icons-react";
import { ComingSoonLabel } from "@/components/coming-soon/ComingSoonLabel";

/**
 * Dashboard entry point for the contributor programme. Contributions are
 * paused for now, so the card is informational and never navigates.
 */
export function ContributorDashboardCard() {
	const { t } = useTranslation("common");

	return (
		<div
			aria-disabled="true"
			className="flex h-full select-none flex-col gap-3 rounded-2xl border border-[#D4E8EA]/70 bg-[#F4F7F7] p-5"
		>
			<div className="flex items-center justify-between gap-3">
				<span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#02474F]/10 text-[#02474F]/60">
					<IconBook2 className="h-5 w-5" aria-hidden />
				</span>
				<span className="rounded-full bg-[#E9EEEE] px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-[#02474F]/60">
					{t("contributorCardBadge")}
				</span>
			</div>

			<div className="flex flex-col gap-1">
				<h2 className="break-words text-base font-semibold text-[#02474F]/65 [overflow-wrap:anywhere]">
					{t("contributorDashboardHubTitle")}
				</h2>
				<p className="break-words text-sm leading-relaxed text-[#1A4349]/65 [overflow-wrap:anywhere]">
					{t("contributorDashboardHubDescription")}
				</p>
			</div>

			<div className="mt-auto pt-1">
				<ComingSoonLabel teaser={t("contributorProgramDescription")} />
			</div>
		</div>
	);
}
