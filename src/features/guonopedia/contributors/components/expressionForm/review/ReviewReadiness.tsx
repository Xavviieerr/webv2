"use client";

import { useTranslation } from "react-i18next";
import { IconAlertTriangle, IconInfoCircle } from "@tabler/icons-react";
import { cn } from "@/lib/utils";

export function ReviewReadiness({
	issues,
}: {
	issues: string[];
}) {
	const { t } = useTranslation("common");
	const ready = issues.length === 0;

	return (
		<section
			className={cn(
				"flex flex-col gap-3 rounded-2xl border p-4",
				ready
					? "border-emerald-200 bg-emerald-50/80"
					: "border-primary/20 bg-secondary-foreground/10",
			)}
		>
			<div className="flex items-start gap-2">
				<IconAlertTriangle
					className={cn(
						"mt-0.5 h-4 w-4 shrink-0",
						ready ? "text-emerald-700" : "text-primary/70",
					)}
				/>
				<div className="flex flex-col gap-1">
					<h4
						className={cn(
							"text-sm font-semibold",
							ready ? "text-emerald-900" : "text-primary",
						)}
					>
						{t("expressionReadinessTitle")}
					</h4>
					<p
						className={cn(
							"text-xs leading-relaxed",
							ready ? "text-emerald-800" : "text-primary/75",
						)}
					>
						{t("expressionReadinessDescription")}
					</p>
				</div>
			</div>
			<ul className="flex flex-col gap-1.5 pl-6">
				{issues.map((issue) => (
					<li
						key={issue}
						className="list-disc text-xs leading-relaxed text-primary/75"
					>
						{t(issue)}
					</li>
				))}
			</ul>
			<p
				className={cn(
					"flex items-start gap-1.5 text-xs leading-relaxed",
					ready ? "text-emerald-800" : "text-primary/75",
				)}
			>
				<IconInfoCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
				{ready
					? t("expressionReadyForReview")
					: t("expressionSubmitOnDetailHint")}
			</p>
		</section>
	);
}
