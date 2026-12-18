"use client";

import { useTranslation } from "react-i18next";
import { IconMessage } from "@tabler/icons-react";
import { getExpressionKindLabelKey } from "@/features/guonopedia/expressions/constants";
import type { ExpressionDetail } from "@/features/guonopedia/expressions/types";
import { ExpressionStatusBadge } from "../ExpressionStatusBadge";

/** Owner detail header: kind badge, workflow status, expression text and meaning. */
export function ExpressionDetailHeader({
	expression,
}: {
	expression: ExpressionDetail;
}) {
	const { t } = useTranslation("common");

	return (
		<header className="relative overflow-hidden rounded-[2rem] border border-primary/10 bg-secondary-foreground/10 px-6 py-8 sm:px-10 sm:py-10">
			<div className="relative z-10 flex flex-col gap-4">
				<div className="flex flex-wrap items-center gap-2">
					<span className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-base-yellow">
						<IconMessage className="h-6 w-6" />
					</span>
					<span className="rounded-full border border-dashed border-primary/25 bg-secondary-foreground/10 px-2.5 py-0.5 text-[11px] font-semibold text-primary">
						{t(getExpressionKindLabelKey(expression.kind))}
					</span>
					<ExpressionStatusBadge status={expression.status} />
				</div>

				<h1 className="break-words text-2xl font-semibold leading-snug text-primary sm:text-3xl [overflow-wrap:anywhere]">
					{expression.text}
				</h1>

				{expression.meaning && (
					<p className="max-w-3xl whitespace-pre-line break-words text-sm leading-relaxed text-primary/70 sm:text-base [overflow-wrap:anywhere]">
						{expression.meaning}
					</p>
				)}

				{/*
				 * Audio playback is hidden while audio contributions are out of
				 * scope. Restore together with the CoreStep audio fields.
				 */}
			</div>
			<div
				aria-hidden
				className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-secondary-foreground-50"
			/>
		</header>
	);
}
