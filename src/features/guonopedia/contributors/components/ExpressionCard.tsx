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

export function ExpressionCard({ expression }: ExpressionCardProps) {
	const { t } = useTranslation("common");
	const updatedAt = expression.updatedAt || expression.createdAt;
	const isRejected = expression.status === "rejected";

	return (
		<Link
			href={`${LIST_HREF}/${expression.id}`}
			className="group flex min-h-[240px] flex-col overflow-hidden rounded-2xl border border-[#0D4D4D]/10 bg-[#D4E8EA] p-5 transition-all hover:-translate-y-0.5 hover:border-[#0D4D4D]/25 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0D4D4D] focus-visible:ring-offset-2"
		>
			<div className="flex items-start justify-between gap-3">
				<span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#1565C0] text-white">
					<IconMessage className="h-5 w-5" />
				</span>
				<ExpressionStatusBadge status={expression.status} />
			</div>

			<div className="mt-4 flex flex-1 flex-col gap-2">
				<span className="w-fit rounded-full border border-[#0D4D4D]/15 bg-white/70 px-2.5 py-0.5 text-[11px] font-semibold text-[#0D4D4D]">
					{t(getExpressionKindLabelKey(expression.kind))}
				</span>
				<h3 className="line-clamp-3 break-words text-base font-semibold leading-snug text-[#0D4D4D] group-hover:underline group-hover:underline-offset-4 [overflow-wrap:anywhere]">
					{expression.text}
				</h3>

				{isRejected && expression.rejectionReason && (
					<div className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-800">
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
			</div>

			<div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#0D4D4D]/10 pt-3 text-xs text-gray-500">
				{formatExpressionDate(updatedAt) && (
					<span>
						{t("updatedOnDate", {
							date: formatExpressionDate(updatedAt),
						})}
					</span>
				)}
				<span className="inline-flex items-center gap-1 text-sm font-semibold text-[#0D4D4D]">
					{t("viewExpression")}
					<IconArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
				</span>
			</div>
		</Link>
	);
}
