"use client";

import Link from "next/link";
import { useTranslation } from "react-i18next";
import {
	IconAlertTriangle,
	IconArrowRight,
	IconMessage,
} from "@tabler/icons-react";
import {
	EXPRESSION_CONTRIBUTE_PATH,
	getExpressionKindLabelKey,
} from "@/features/guonopedia/expressions/constants";
import { formatExpressionDate } from "@/features/guonopedia/expressions/utils";
import type { ExpressionListItem } from "@/features/guonopedia/expressions/types";
import { ExpressionStatusBadge } from "./ExpressionStatusBadge";

const LIST_HREF = EXPRESSION_CONTRIBUTE_PATH;

interface ExpressionCardProps {
	expression: ExpressionListItem;
}

/**
 * Contributor card for one expression. It mirrors the density of the names
 * directory: kind and status at the top, the expression and its meaning in the
 * middle, themes as chips, and the updated date in the footer.
 */
export function ExpressionCard({ expression }: ExpressionCardProps) {
	const { t } = useTranslation("common");
	const updatedAt = expression.updatedAt || expression.createdAt;
	const isRejected = expression.status === "rejected";
	const themes = expression.themes ?? [];

	return (
		<Link
			href={`${LIST_HREF}/${expression.id}`}
			className="group relative flex flex-col overflow-hidden rounded-2xl border border-primary/20 bg-secondary-foreground/5 p-4 transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-lg hover:shadow-primary/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 sm:p-5"
		>
			<span
				aria-hidden
				className="pointer-events-none absolute -right-10 -top-10 h-24 w-24 rounded-full bg-primary/5 transition-transform duration-300 group-hover:scale-125"
			/>

			<div className="relative flex items-start justify-between gap-2">
				<span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary text-base-yellow">
					<IconMessage className="h-[18px] w-[18px]" />
				</span>
				<ExpressionStatusBadge status={expression.status} />
			</div>

			<div className="relative mt-3 flex flex-wrap items-center gap-1.5">
				<span className="w-fit rounded-full border border-dashed border-primary/30 bg-primary/10 px-2.5 py-0.5 text-[11px] font-semibold text-primary">
					{t(getExpressionKindLabelKey(expression.kind))}
				</span>
			</div>

			<h3 className="relative mt-2 line-clamp-2 break-words text-base font-semibold leading-snug text-primary [overflow-wrap:anywhere]">
				{expression.text}
			</h3>

			{expression.meaning && (
				<p className="relative mt-1 line-clamp-2 break-words text-[13px] leading-relaxed text-primary/60 [overflow-wrap:anywhere]">
					{expression.meaning}
				</p>
			)}

			{isRejected && expression.rejectionReason && (
				<div className="relative mt-3 flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-800">
					<IconAlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
					<span className="min-w-0">
						<span className="block font-semibold">
							{t("reviewerNote")}
						</span>
						<span className="line-clamp-2">
							{expression.rejectionReason}
						</span>
					</span>
				</div>
			)}

			{themes.length > 0 && (
				<div className="relative mt-3 flex flex-wrap gap-1.5">
					{themes.slice(0, 3).map((theme) => (
						<span
							key={theme.id}
							className="rounded-full border border-dashed border-primary/20 bg-primary/5 px-2.5 py-0.5 text-[11px] font-medium text-primary/70"
						>
							{theme.name ?? theme.slug ?? theme.id}
						</span>
					))}
					{themes.length > 3 && (
						<span className="rounded-full bg-primary/5 px-2 py-0.5 text-[11px] font-medium text-primary/55">
							+{themes.length - 3}
						</span>
					)}
				</div>
			)}

			<div className="relative mt-auto flex flex-wrap items-center justify-between gap-2 border-t border-primary/10 pt-3 text-xs text-primary/50">
				{formatExpressionDate(updatedAt) ? (
					<span>
						{t("updatedOnDate", {
							date: formatExpressionDate(updatedAt),
						})}
					</span>
				) : (
					<span />
				)}
				<span className="inline-flex items-center gap-1 text-[13px] font-semibold text-primary/70 transition-colors group-hover:text-primary">
					{t("viewExpression")}
					<IconArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
				</span>
			</div>
		</Link>
	);
}
