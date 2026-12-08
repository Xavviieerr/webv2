"use client";

import { useTranslation } from "react-i18next";
import { IconChevronLeft, IconChevronRight } from "@tabler/icons-react";

export function FolktalePagination({
	currentPage,
	totalPages,
	onPageChange,
}: {
	currentPage: number;
	totalPages: number;
	onPageChange: (page: number) => void;
}) {
	const { t } = useTranslation("common");

	if (totalPages <= 1) return null;

	return (
		<div className="flex items-center justify-center gap-3 py-8">
			<button
				type="button"
				onClick={() => onPageChange(currentPage - 1)}
				disabled={currentPage <= 1}
				className="flex cursor-pointer items-center gap-1 rounded-lg border border-[#0D4D4D]/15 bg-[#D4E8EA]/30 px-4 py-2 text-sm font-medium text-[#0D4D4D] transition-colors hover:bg-[#D4E8EA]/60 disabled:cursor-not-allowed disabled:opacity-40"
			>
				<IconChevronLeft size={16} />
				{t("previous")}
			</button>
			<span className="px-2 text-sm text-[#0D4D4D]/70">
				{t("pageOfPages", {
					page: currentPage,
					totalPages,
				})}
			</span>
			<button
				type="button"
				onClick={() => onPageChange(currentPage + 1)}
				disabled={currentPage >= totalPages}
				className="flex cursor-pointer items-center gap-1 rounded-lg border border-[#0D4D4D]/15 bg-[#D4E8EA]/30 px-4 py-2 text-sm font-medium text-[#0D4D4D] transition-colors hover:bg-[#D4E8EA]/60 disabled:cursor-not-allowed disabled:opacity-40"
			>
				{t("next")}
				<IconChevronRight size={16} />
			</button>
		</div>
	);
}
