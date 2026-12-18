"use client";

import { useTranslation } from "react-i18next";
import Link from "next/link";
import { IconLink } from "@tabler/icons-react";
import {
	getExpressionKindLabelKey,
} from "@/features/guonopedia/expressions/constants";
import { formatExpressionDate } from "@/features/guonopedia/expressions/utils";
import type { ExpressionDetail } from "@/features/guonopedia/expressions/types";
import {
	ExpressionDetailFact,
} from "@/features/guonopedia/expressions/components/expression-detail-parts";

/** Owner detail sidebar: metadata, themes and origin attribution. */
export function ExpressionDetailSidebar({
	expression,
}: {
	expression: ExpressionDetail;
}) {
	const { t } = useTranslation("common");
	const themes = expression.themes ?? [];

	return (
		<aside className="flex flex-col gap-4">
			<section className="flex flex-col gap-3 rounded-3xl border border-primary/10 bg-secondary-foreground/20 p-5">
				<h2 className="text-xs font-bold uppercase tracking-[0.16em] text-primary/60">
					{t("expressionDetailsTitle")}
				</h2>
				<ExpressionDetailFact
					label={t("expressionKindLabel")}
					value={t(getExpressionKindLabelKey(expression.kind))}
				/>
				{expression.region && (
					<ExpressionDetailFact
						label={t("regionLabel")}
						value={expression.region}
					/>
				)}
				<ExpressionDetailFact
					label={t("expressionCreatedLabel")}
					value={formatExpressionDate(expression.createdAt)}
				/>
				<ExpressionDetailFact
					label={t("expressionUpdatedLabel")}
					value={formatExpressionDate(expression.updatedAt)}
				/>
				{typeof expression.viewCount === "number" && (
					<ExpressionDetailFact
						label={t("expressionViewsLabel")}
						value={String(expression.viewCount)}
					/>
				)}
			</section>

			<section className="flex flex-col gap-3 rounded-3xl border border-primary/10 bg-secondary-foreground/5 p-5">
				<h2 className="text-xs font-bold uppercase tracking-[0.16em] text-primary/60">
					{t("expressionThemesTitle")}
				</h2>
				{themes.length === 0 ? (
					<p className="text-xs leading-relaxed text-primary/60">
						{t("expressionNoThemes")}
					</p>
				) : (
					<ul className="flex flex-wrap gap-2">
						{themes.map((theme) => (
							<li
								key={theme.id}
								className="rounded-full border border-dashed border-primary/25 bg-secondary-foreground/10 px-2.5 py-0.5 text-xs font-medium text-primary"
							>
								{theme.name ?? theme.slug ?? theme.id}
							</li>
						))}
					</ul>
				)}
			</section>

			{(expression.originFolktaleId || expression.originNote) && (
				<section className="flex flex-col gap-3 rounded-3xl border border-primary/10 bg-secondary-foreground/5 p-5">
					<h2 className="text-xs font-bold uppercase tracking-[0.16em] text-primary/60">
						{t("expressionOriginTitle")}
					</h2>
					{expression.originFolktaleId && (
						<Link
							href={`/dashboard/folktales/${expression.originFolktaleId}`}
							className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary underline underline-offset-4"
						>
							<IconLink className="h-4 w-4" />
							{t("expressionOriginFolktaleLinked")}
						</Link>
					)}
					{expression.originNote && (
						<p className="break-words text-sm leading-relaxed text-primary/70 [overflow-wrap:anywhere]">
							{expression.originNote}
						</p>
					)}
				</section>
			)}
		</aside>
	);
}
