"use client";

import { useTranslation } from "react-i18next";
import { cn } from "@/lib/utils";
import {
	getExpressionStatusLabelKey,
	getExpressionStatusTone,
} from "@/features/guonopedia/expressions/constants";

interface ExpressionStatusBadgeProps {
	status?: string;
	className?: string;
}

export function ExpressionStatusBadge({
	status,
	className,
}: ExpressionStatusBadgeProps) {
	const { t } = useTranslation("common");
	const tone = getExpressionStatusTone(status);

	return (
		<span
			className={cn(
				"inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1 text-[11px] font-semibold",
				tone.badge,
				className,
			)}
		>
			<span className={cn("h-1.5 w-1.5 rounded-full", tone.dot)} />
			{t(getExpressionStatusLabelKey(status))}
		</span>
	);
}
