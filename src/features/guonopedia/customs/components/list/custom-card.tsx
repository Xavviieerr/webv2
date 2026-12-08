"use client";

import Link from "next/link";
import { useTranslation } from "react-i18next";
import { ChevronRight, Palette } from "lucide-react";
import { getCustomCategoryLabelKey, ROUTE_CUSTOMS } from "../../constants";
import type { CustomListItem } from "../../types";

export function CustomCard({ custom }: { custom: CustomListItem }) {
	const { t } = useTranslation("common");

	return (
		<Link
			href={`${ROUTE_CUSTOMS}/${custom.id}`}
			className="group flex cursor-pointer flex-col rounded-2xl border border-[#02474F]/10 bg-[#D4E8EA]/70 p-5 transition-all duration-300 hover:border-[#0E808D]/50 hover:shadow-md"
		>
			<div className="mb-3 flex h-36 w-full items-center justify-center overflow-hidden rounded-xl bg-[radial-gradient(circle_at_30%_20%,#F2FEFF_0%,#D4E8EA_60%,#BBDDE0_100%)]">
				<span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/80 text-[#0E808D] shadow-sm">
					<Palette className="h-7 w-7" />
				</span>
			</div>

			<div className="mb-1 flex items-start gap-2">
				<h3 className="min-w-0 flex-1 truncate text-lg font-semibold text-[#02474F] transition-colors group-hover:text-[#0E808D]">
					{custom.title}
				</h3>
				<ChevronRight className="mt-1 h-4 w-4 shrink-0 text-[#0D4D4D]/20 transition-colors group-hover:text-[#0E808D]" />
			</div>

			{custom.localTitle && (
				<p className="mb-1 truncate text-sm italic text-[#0D4D4D]/60">
					{custom.localTitle}
				</p>
			)}

			{custom.shortDescription && (
				<p className="mb-3 line-clamp-2 text-[13px] text-[#0D4D4D]/60">
					{custom.shortDescription}
				</p>
			)}

			<div className="mt-auto flex flex-wrap items-center gap-2">
				<span className="inline-flex items-center rounded-xl border border-dashed border-[#0E808D]/30 bg-[#0E808D]/10 px-2.5 py-0.5 text-[11px] font-medium text-[#0E808D]">
					{t(getCustomCategoryLabelKey(custom.category))}
				</span>
				{custom.subCategory && (
					<span className="inline-flex items-center rounded-xl border border-[#0D4D4D]/10 bg-white/60 px-2.5 py-0.5 text-[11px] font-medium text-[#0D4D4D]/70">
						{custom.subCategory}
					</span>
				)}
			</div>
		</Link>
	);
}
