"use client";

import { useTranslation } from "react-i18next";
import {
	IconCalendar,
	IconCategory,
	IconLeaf,
	IconMapPin,
	IconPalette,
	IconTag,
	IconWorld,
} from "@tabler/icons-react";
import { getCustomCategoryLabelKey } from "../../constants";
import type { CustomDetail } from "../../types";
import { CustomInfoPanel, CustomInfoRow } from "./CustomInfoPanel";

export function CustomDetailAside({ custom }: { custom: CustomDetail }) {
	const { t } = useTranslation("common");
	const tags = custom.tags ?? [];
	const hasAtAGlance = Boolean(
		custom.region ||
			custom.season ||
			custom.period ||
			custom.historicalOrigin ||
			custom.isStillPracticed != null ||
			tags.length > 0,
	);
	const hasCategory = Boolean(custom.category || custom.subCategory);

	return (
		<aside className="flex flex-col gap-4">
			{hasCategory && (
				<CustomInfoPanel
					title={t("category")}
					icon={<IconCategory className="h-4 w-4" />}
				>
					<div className="flex flex-col gap-3">
						{custom.category && (
							<CustomInfoRow
								icon={<IconPalette className="h-3.5 w-3.5" />}
								label={t("category")}
								value={t(
									getCustomCategoryLabelKey(custom.category),
								)}
							/>
						)}
						{custom.subCategory && (
							<CustomInfoRow
								icon={<IconTag className="h-3.5 w-3.5" />}
								label={t("customSubCategoryLabel")}
								value={custom.subCategory}
							/>
						)}
					</div>
				</CustomInfoPanel>
			)}

			{hasAtAGlance && (
				<CustomInfoPanel
					title={t("atAGlanceLabel")}
					icon={<IconMapPin className="h-4 w-4" />}
				>
					<div className="flex flex-col gap-3">
						{custom.region && (
							<CustomInfoRow
								icon={<IconMapPin className="h-3.5 w-3.5" />}
								label={t("regionLabel")}
								value={custom.region}
							/>
						)}
						{custom.season && (
							<CustomInfoRow
								icon={<IconCalendar className="h-3.5 w-3.5" />}
								label={t("customSeasonLabel")}
								value={custom.season}
							/>
						)}
						{custom.period && (
							<CustomInfoRow
								icon={<IconCalendar className="h-3.5 w-3.5" />}
								label={t("customPeriodLabel")}
								value={custom.period}
							/>
						)}
						{custom.historicalOrigin && (
							<CustomInfoRow
								icon={<IconWorld className="h-3.5 w-3.5" />}
								label={t("customHistoricalOriginLabel")}
								value={custom.historicalOrigin}
							/>
						)}
						{custom.isStillPracticed != null && (
							<CustomInfoRow
								icon={<IconLeaf className="h-3.5 w-3.5" />}
								label={t("customStillPracticedLabel")}
								value={
									custom.isStillPracticed
										? t("yes")
										: t("no")
								}
							/>
						)}
						{tags.length > 0 && (
							<div className="flex flex-col gap-1.5">
								<span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wide text-[#0D4D4D]/50">
									<IconTag className="h-3.5 w-3.5" />
									{t("tagsLabel")}
								</span>
								<div className="flex flex-wrap gap-1.5">
									{tags.map((tag) => (
										<span
											key={tag}
											className="break-words rounded-full border border-[#0D4D4D]/10 bg-[#F2FEFF] px-2.5 py-1 text-xs font-medium text-[#0D4D4D] [overflow-wrap:anywhere]"
										>
											{tag}
										</span>
									))}
								</div>
							</div>
						)}
					</div>
				</CustomInfoPanel>
			)}

			{custom.modernAdaptation && (
				<CustomInfoPanel
					title={t("customModernAdaptationLabel")}
					icon={<IconLeaf className="h-4 w-4" />}
				>
					<p className="break-words text-sm leading-relaxed text-[#0D4D4D] [overflow-wrap:anywhere]">
						{custom.modernAdaptation}
					</p>
				</CustomInfoPanel>
			)}
		</aside>
	);
}
