"use client";

import { useEffect, useRef, useState } from "react";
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
	/**
	 * Show only the action label and reveal the "Coming Soon" status on hover,
	 * focus, or click/tap. Useful for an inactive button that should stay compact.
	 */
	revealStatusOnInteraction?: boolean;
}

const TOOLTIP_CONTENT_CLASSES =
	"max-w-xs rounded-xl border border-[#41A3AD]/40 bg-[#02474F] px-3.5 py-2.5 text-left text-xs leading-relaxed text-[#F2FEFF] shadow-xl shadow-[#02474F]/25 [&>svg]:hidden";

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
	revealStatusOnInteraction = false,
}: ComingSoonLabelProps) {
	const { t } = useTranslation("common");
	const [open, setOpen] = useState(false);
	const triggerRef = useRef<HTMLSpanElement>(null);

	useEffect(() => {
		if (!open) return;

		const handlePointerDown = (event: PointerEvent) => {
			if (!triggerRef.current?.contains(event.target as Node)) {
				setOpen(false);
			}
		};

		document.addEventListener("pointerdown", handlePointerDown);
		return () => document.removeEventListener("pointerdown", handlePointerDown);
	}, [open]);

	const statusText = t("comingSoon");
	const statusIcon = icon ?? <Clock3 className="h-3.5 w-3.5" aria-hidden />;
	const showInlineStatus = !revealStatusOnInteraction || !actionLabel;
	const hasCustomStatus = revealStatusOnInteraction && Boolean(actionLabel);
	const hasTooltip = Boolean(teaser) || hasCustomStatus;

	const label = (
		<span
			ref={triggerRef}
			role={revealStatusOnInteraction ? "button" : undefined}
			tabIndex={0}
			aria-disabled="true"
			onClick={revealStatusOnInteraction ? () => setOpen(true) : undefined}
			onKeyDown={
				revealStatusOnInteraction
					? (event) => {
							if (event.key === "Enter" || event.key === " ") {
								event.preventDefault();
								setOpen(true);
							}
						}
					: undefined
			}
			className={cn(
				"inline-flex w-fit max-w-full cursor-not-allowed select-none flex-wrap items-center justify-center gap-2 rounded-full border border-[#0D4D4D]/15 bg-[#0D4D4D]/5 px-4 py-2 text-center text-xs font-semibold uppercase tracking-[0.12em] text-[#0D4D4D]/80 outline-none transition-colors focus-visible:ring-2 focus-visible:ring-[#0E808D]/40",
				className,
			)}
		>
			{actionLabel && (
				<>
					<span className={actionClassName}>{actionLabel}</span>
					{showInlineStatus && (
						<span aria-hidden className="opacity-60">
							·
						</span>
					)}
				</>
			)}
			{showInlineStatus && (
				<span className="inline-flex items-center gap-1.5">
					{statusIcon}
					{statusText}
				</span>
			)}
		</span>
	);

	if (!hasTooltip) return label;

	return (
		<TooltipProvider delayDuration={150}>
			<Tooltip
				open={revealStatusOnInteraction ? open : undefined}
				onOpenChange={revealStatusOnInteraction ? setOpen : undefined}
			>
				<TooltipTrigger asChild>{label}</TooltipTrigger>
				<TooltipContent
					sideOffset={8}
					className={TOOLTIP_CONTENT_CLASSES}
				>
					{hasCustomStatus && (
						<div className="flex items-center gap-1.5 font-semibold text-[#FBEDCA]">
							{statusIcon}
							<span>{statusText}</span>
						</div>
					)}
					{teaser && (
						<p className={cn(hasCustomStatus && "mt-1.5 text-[#E8F6F7]/80")}>
							{teaser}
						</p>
					)}
				</TooltipContent>
			</Tooltip>
		</TooltipProvider>
	);
}
