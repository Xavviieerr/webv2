"use client";

import { useTranslation } from "react-i18next";
import {
	IconEye,
	IconMapPin,
	IconPalette,
} from "@tabler/icons-react";
import { getCustomCategoryLabelKey } from "../../constants";
import type { CustomDetail } from "../../types";
import { formatCustomDate } from "../../utils";

export function CustomHero({ custom }: { custom: CustomDetail }) {
	const { t } = useTranslation("common");
	const publishedOn = formatCustomDate(
		custom.approvedAt ?? custom.createdAt,
	);

	return (
		<header className="overflow-hidden rounded-3xl bg-[#D4E8EA]">
			<div className="grid gap-6 p-6 sm:p-8 lg:grid-cols-[minmax(0,1fr)_300px]">
				<div className="flex flex-col gap-4">
					<div className="flex flex-wrap items-center gap-2">
						<span className="rounded-full border border-[#0D4D4D]/15 bg-white/70 px-2.5 py-1 text-[11px] font-semibold text-[#0D4D4D]">
							{t(getCustomCategoryLabelKey(custom.category))}
						</span>
						{custom.subCategory && (
							<span className="rounded-full border border-[#0D4D4D]/10 bg-white/50 px-2.5 py-1 text-[11px] font-medium text-[#0D4D4D]/70">
								{custom.subCategory}
							</span>
						)}
						{custom.region && (
							<span className="inline-flex items-center gap-1 rounded-full border border-[#0D4D4D]/10 bg-white/50 px-2.5 py-1 text-[11px] font-medium text-[#0D4D4D]/70">
								<IconMapPin className="h-3 w-3" />
								{custom.region}
							</span>
						)}
					</div>

					<div className="flex flex-col gap-1">
						<h1 className="break-words text-3xl font-semibold leading-tight text-[#0D4D4D] [overflow-wrap:anywhere] sm:text-4xl">
							{custom.title}
						</h1>
						{custom.localTitle && (
							<p className="break-words text-base italic text-[#0D4D4D]/70 [overflow-wrap:anywhere]">
								{custom.localTitle}
							</p>
						)}
					</div>

					{custom.shortDescription && (
						<p className="max-w-2xl break-words text-sm leading-relaxed text-gray-700 [overflow-wrap:anywhere] sm:text-base">
							{custom.shortDescription}
						</p>
					)}

					{typeof custom.viewCount === "number" && (
						<div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[#0D4D4D]/70">
							<span className="inline-flex items-center gap-1.5">
								<IconEye className="h-4 w-4" />
								{t("viewsCount", {
									count: custom.viewCount,
								})}
							</span>
						</div>
					)}

					{publishedOn && (
						<p className="text-xs text-[#0D4D4D]/60">
							{t("publishedOnDate", { date: publishedOn })}
						</p>
					)}
				</div>

				<div className="relative min-h-[200px] overflow-hidden rounded-2xl bg-white/50">
					{custom.coverImage ? (
						<img
							src={custom.coverImage}
							alt=""
							className="h-full w-full object-cover"
						/>
					) : (
						<div className="flex h-full min-h-[200px] flex-col items-center justify-center gap-2 bg-[radial-gradient(circle_at_30%_20%,#FFFFFF_0%,#F2FEFF_55%,#D4E8EA_100%)] p-5 text-center">
							<span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white text-[#0D4D4D]">
								<IconPalette className="h-5 w-5" />
							</span>
						</div>
					)}
				</div>
			</div>
		</header>
	);
}
