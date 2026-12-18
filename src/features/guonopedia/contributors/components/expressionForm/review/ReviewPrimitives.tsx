"use client";

import type { ReactNode } from "react";
import { useTranslation } from "react-i18next";
import { cn } from "@/lib/utils";
import { useGetPublishedFolktaleQuery } from "@/features/guonopedia/folktales/api";

export function ReviewSection({
	title,
	onEdit,
	editLabel,
	children,
}: {
	title: string;
	onEdit: () => void;
	editLabel: string;
	children: ReactNode;
}) {
	return (
		<section className="flex flex-col gap-3 rounded-2xl border border-primary/10 bg-secondary-foreground/15 p-4">
			<div className="flex items-center justify-between gap-2">
				<h4 className="text-xs font-bold uppercase tracking-[0.16em] text-primary/60">
					{title}
				</h4>
				<button
					type="button"
					onClick={onEdit}
					className="text-xs font-semibold text-primary underline underline-offset-4"
				>
					{editLabel}
				</button>
			</div>
			<div className="flex flex-col gap-2">{children}</div>
		</section>
	);
}

export function ReviewRow({
	label,
	value,
	multiline,
}: {
	label: string;
	value: string;
	multiline?: boolean;
}) {
	return (
		<div
			className={cn(
				"flex min-w-0 flex-col gap-0.5 border-b border-primary/10 pb-2 last:border-b-0 last:pb-0 sm:flex-row sm:items-start sm:justify-between sm:gap-4",
				multiline && "sm:flex-col sm:items-stretch",
			)}
		>
			<span className="text-xs font-medium uppercase tracking-wide text-primary/50">
				{label}
			</span>
			<span
				className={cn(
					"min-w-0 break-words text-sm text-primary [overflow-wrap:anywhere]",
					multiline
						? "whitespace-pre-line leading-relaxed"
						: "sm:max-w-[70%] sm:text-right",
				)}
			>
				{value}
			</span>
		</div>
	);
}

export function ReviewSubheading({ children }: { children: ReactNode }) {
	return (
		<h5 className="text-[11px] font-bold uppercase tracking-[0.14em] text-primary/50">
			{children}
		</h5>
	);
}

export function OriginFolktaleRow({ folktaleId }: { folktaleId: string }) {
	const { t } = useTranslation("common");
	const { data, isLoading } = useGetPublishedFolktaleQuery(folktaleId);

	return (
		<ReviewRow
			label={t("expressionOriginFolktaleLabel")}
			value={
				data?.title ??
				(isLoading
					? t("loading")
					: t("expressionOriginFolktaleLinked"))
			}
		/>
	);
}
