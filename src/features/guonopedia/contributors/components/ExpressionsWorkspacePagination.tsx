"use client";

import { useTranslation } from "react-i18next";
import {
	IconChevronLeft,
	IconChevronRight,
} from "@tabler/icons-react";

export function ExpressionsWorkspacePagination({
	currentPage,
	totalPages,
	isFetching,
	onPrevious,
	onNext,
}: {
	currentPage: number;
	totalPages: number;
	isFetching: boolean;
	onPrevious: () => void;
	onNext: () => void;
}) {
	const { t } = useTranslation("common");
	const buttonClassName =
		"inline-flex items-center gap-1.5 rounded-full border border-[#0D4D4D]/15 bg-white px-4 py-2 text-sm font-medium text-[#0D4D4D] transition-colors hover:bg-[#F2FEFF] disabled:cursor-not-allowed disabled:opacity-40";

	return (
		<nav
			aria-label={t("myExpressionsTitle")}
			className="flex flex-wrap items-center justify-center gap-3 py-4"
		>
			<button
				type="button"
				onClick={onPrevious}
				disabled={currentPage <= 1 || isFetching}
				className={buttonClassName}
			>
				<IconChevronLeft className="h-4 w-4" />
				{t("previousPage")}
			</button>
			<span className="text-sm text-[#0D4D4D]/70">
				{t("pageOfPages", { page: currentPage, totalPages })}
			</span>
			<button
				type="button"
				onClick={onNext}
				disabled={currentPage >= totalPages || isFetching}
				className={buttonClassName}
			>
				{t("nextPage")}
				<IconChevronRight className="h-4 w-4" />
			</button>
		</nav>
	);
}
