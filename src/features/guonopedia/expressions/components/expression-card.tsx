"use client";

import Link from "next/link";
import { useTranslation } from "react-i18next";
import { IconChevronRight, IconMessage } from "@tabler/icons-react";
import {
	ROUTE_EXPRESSIONS,
	getExpressionKindLabelKey,
} from "../constants";
import type { ExpressionListItem } from "../types";

/**
 * Reader card for a live expression. Public list rows are lean (text, kind,
 * optional themes/audio), so nothing here assumes an owner-only field.
 */
export function ExpressionCard({
	expression,
}: {
	expression: ExpressionListItem;
}) {
	const { t } = useTranslation("common");
	const themes = expression.themes ?? [];

	return (
		<Link
			href={`${ROUTE_EXPRESSIONS}/${expression.id}`}
			className="group flex cursor-pointer flex-col rounded-3xl border border-primary/10 bg-secondary-foreground/5 p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5"
		>
			<div className="mb-3 flex items-start gap-3">
				<span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary text-base-yellow">
					<IconMessage className="h-5 w-5" />
				</span>
				<div className="flex min-w-0 flex-1 flex-col gap-1.5">
					<h3 className="line-clamp-2 break-words text-lg font-semibold leading-snug text-primary transition-colors group-hover:text-primary-2 [overflow-wrap:anywhere]">
						{expression.text}
					</h3>
					<div className="flex flex-wrap items-center gap-1.5">
						<span className="inline-flex items-center rounded-full border border-dashed border-primary/25 bg-primary/5 px-2.5 py-0.5 text-[11px] font-medium text-primary">
							{t(getExpressionKindLabelKey(expression.kind))}
						</span>
						{/*
						 * Audio is hidden while audio contributions are out of
						 * scope. Restore with the CoreStep audio fields.
						 *
						{expression.audioUrl && (
							<span className="inline-flex items-center gap-1 text-[11px] text-primary/50">
								<IconVolume className="h-3 w-3" />
								{t("expressionCardHasAudio")}
							</span>
						)}
						*/}
					</div>
				</div>
				<IconChevronRight className="mt-1 h-4 w-4 shrink-0 text-primary/25 transition-colors group-hover:text-primary" />
			</div>

			{expression.meaning && (
				<p className="mb-3 line-clamp-2 break-words text-[13px] leading-relaxed text-primary/60 [overflow-wrap:anywhere]">
					{expression.meaning}
				</p>
			)}

			{themes.length > 0 && (
				<div className="mt-auto flex flex-wrap gap-1.5">
					{themes.slice(0, 3).map((theme) => (
						<span
							key={theme.id}
							className="rounded-full border border-dashed border-primary/20 bg-primary/5 px-2.5 py-0.5 text-[11px] font-medium text-primary/70"
						>
							{theme.name ?? theme.slug ?? theme.id}
						</span>
					))}
				</div>
			)}
		</Link>
	);
}
