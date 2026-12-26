"use client";

import type { ReactNode } from "react";
import { Clock3 } from "lucide-react";
import { useTranslation } from "react-i18next";
import { cn } from "@/lib/utils";
import {
	Tooltip,
	TooltipContent,
	TooltipProvider,
	TooltipTrigger,
} from "@/components/ui/tooltip";

interface ComingSoonLabelProps {
	/** Styling for the disabled control itself. */
	className?: string;
	/** Optional action context shown before the status, e.g. "Contribute to Places". */
	actionLabel?: string;
	actionClassName?: string;
	/** Short explanation of what is on the way, shown in an accessible tooltip. */
	teaser?: string;
	icon?: ReactNode;
}

/**
 * Non-interactive control that marks a feature as coming soon. It never
 * navigates; hovering or focusing reveals the teaser so visitors can see what
 * is on the way without leaving the page.
 */
export function ComingSoonLabel({
	className,
	actionLabel,
	actionClassName,
	teaser,
	icon,
}: ComingSoonLabelProps) {
	const { t } = useTranslation("common");

	const label = (
		<span
			tabIndex={0}
			aria-disabled="true"
			className={cn(
				"inline-flex w-fit max-w-full flex-wrap cursor-not-allowed select-none items-center justify-center gap-2 rounded-full border border-[#0D4D4D]/15 bg-[#0D4D4D]/5 px-4 py-2 text-center text-xs font-semibold uppercase tracking-[0.12em] text-[#0D4D4D]/80 outline-none transition-colors focus-visible:ring-2 focus-visible:ring-[#0E808D]/40",
				className,
			)}
		>
			{actionLabel && (
				<>
					<span className={actionClassName}>{actionLabel}</span>
					<span aria-hidden className="opacity-60">
						·
					</span>
				</>
			)}
			<span className="inline-flex items-center gap-1.5">
				{icon ?? <Clock3 className="h-3.5 w-3.5" aria-hidden />}
				{t("comingSoon")}
			</span>
		</span>
	);

	if (!teaser) return label;

	return (
		<TooltipProvider delayDuration={150}>
			<Tooltip>
				<TooltipTrigger asChild>{label}</TooltipTrigger>
				<TooltipContent sideOffset={6} className="max-w-xs leading-relaxed">
					{teaser}
				</TooltipContent>
			</Tooltip>
		</TooltipProvider>
	);
}
