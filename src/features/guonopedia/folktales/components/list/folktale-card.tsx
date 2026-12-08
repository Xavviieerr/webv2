"use client";

import Link from "next/link";
import { useTranslation } from "react-i18next";
import { BookOpen, ChevronRight, Clock } from "lucide-react";
import { getFolktaleTypeLabelKey, ROUTE_FOLKTALES } from "../../constants";
import type { FolktaleListItem } from "../../types";

export function FolktaleCard({ folktale }: { folktale: FolktaleListItem }) {
	const { t } = useTranslation("common");

	return (
		<Link
			href={`${ROUTE_FOLKTALES}/${folktale.id}`}
			className="group flex cursor-pointer flex-col rounded-2xl border border-[#02474F]/10 bg-[#D4E8EA]/70 p-5 transition-all duration-300 hover:border-[#0E808D]/50 hover:shadow-md"
		>
			<div className="mb-3 h-36 w-full overflow-hidden rounded-xl bg-[#D4E8EA]">
				{folktale.coverImage ? (
					<img
						src={folktale.coverImage}
						alt=""
						className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
					/>
				) : (
					<div className="flex h-full w-full items-center justify-center bg-[radial-gradient(circle_at_30%_20%,#F2FEFF_0%,#D4E8EA_60%,#BBDDE0_100%)]">
						<BookOpen className="h-9 w-9 text-[#0E808D]/70" />
					</div>
				)}
			</div>

			<div className="mb-1 flex items-start gap-2">
				<h3 className="min-w-0 flex-1 truncate text-lg font-semibold text-[#02474F] transition-colors group-hover:text-[#0E808D]">
					{folktale.title}
				</h3>
				<ChevronRight className="mt-1 h-4 w-4 shrink-0 text-[#0D4D4D]/20 transition-colors group-hover:text-[#0E808D]" />
			</div>

			{folktale.summary && (
				<p className="mb-3 line-clamp-2 text-[13px] text-[#0D4D4D]/60">
					{folktale.summary}
				</p>
			)}

			<div className="mt-auto flex flex-wrap items-center gap-2">
				<span className="inline-flex items-center rounded-xl border border-dashed border-[#0E808D]/30 bg-[#0E808D]/10 px-2.5 py-0.5 text-[11px] font-medium text-[#0E808D]">
					{t(getFolktaleTypeLabelKey(folktale.type))}
				</span>
				{folktale.readingTimeMinutes > 0 && (
					<span className="inline-flex items-center gap-1 text-[12px] text-[#0D4D4D]/50">
						<Clock size={11} />
						{t("folktaleReadingTime", {
							count: folktale.readingTimeMinutes,
						})}
					</span>
				)}
			</div>
		</Link>
	);
}
