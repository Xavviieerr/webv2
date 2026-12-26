"use client";

import Link from "next/link";
import { Hourglass } from "lucide-react";
import { useTranslation } from "react-i18next";
import { cn } from "@/lib/utils";

interface ComingSoonPageProps {
	className?: string;
	/** Translation key for the section heading. Defaults to the generic "Coming Soon". */
	titleKey?: string;
	/** Translation key for the teaser copy. */
	descriptionKey?: string;
	backHref?: string;
	backLabelKey?: string;
}

/**
 * Shared full-page state for routes that are not live yet. Follows the
 * existing dashboard coming-soon pattern: icon, heading, teaser and an
 * optional route back.
 */
export function ComingSoonPage({
	className,
	titleKey,
	descriptionKey,
	backHref,
	backLabelKey,
}: ComingSoonPageProps) {
	const { t } = useTranslation("common");
	const title = titleKey ? t(titleKey) : t("comingSoon");
	const description = descriptionKey
		? t(descriptionKey)
		: t("comingSoonMessage");

	return (
		<div
			className={cn(
				"flex min-h-[60vh] w-full flex-col items-center justify-center px-4 py-12",
				className,
			)}
		>
			<div className="w-full max-w-lg text-center">
				<div className="mb-6 inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-[#D4E8EA] text-[#1A4349]">
					<Hourglass className="h-8 w-8" aria-hidden />
				</div>
				{titleKey && (
					<span className="mb-2 inline-flex items-center rounded-full border border-[#0D4D4D]/15 bg-[#0D4D4D]/5 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-[#0D4D4D]/70">
						{t("comingSoon")}
					</span>
				)}
				<h1 className="mb-2 text-2xl font-semibold text-[#291E0A]">
					{title}
				</h1>
				<p className="mb-8 text-base leading-relaxed text-[#111111]">
					{description}
				</p>
				{backHref && (
					<Link
						href={backHref}
						className="inline-flex items-center justify-center rounded-lg bg-[#1A4349] px-6 py-3 font-medium text-white transition-colors hover:bg-[#1A4349]/90"
					>
						{backLabelKey ? t(backLabelKey) : t("back")}
					</Link>
				)}
			</div>
		</div>
	);
}
