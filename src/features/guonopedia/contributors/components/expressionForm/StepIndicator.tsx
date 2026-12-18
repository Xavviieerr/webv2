"use client";

import { useTranslation } from "react-i18next";
import { IconCheck } from "@tabler/icons-react";
import { cn } from "@/lib/utils";
import { EXPRESSION_STEPS, type ExpressionStep } from "../../expressionForm/types";

export function StepIndicator({
	step,
	onSelect,
}: {
	step: ExpressionStep;
	onSelect: (step: ExpressionStep) => void;
}) {
	const { t } = useTranslation("common");

	return (
		<nav
			aria-label={t("expressionStepsLabel")}
			className="rounded-3xl border border-primary/10 bg-secondary-foreground/5 p-2.5"
		>
			<ol className="flex flex-col gap-1.5 sm:flex-row sm:items-stretch">
				{EXPRESSION_STEPS.map((item, index) => {
					const isCurrent = item.id === step;
					const isDone = item.id < step;

					return (
						<li key={item.id} className="flex flex-1 items-center gap-2">
							<button
								type="button"
								onClick={() => onSelect(item.id)}
								disabled={item.id >= step}
								aria-current={isCurrent ? "step" : undefined}
								className={cn(
									"group flex w-full items-center gap-2.5 rounded-2xl px-2.5 py-2 text-left transition-all",
									isCurrent
										? "bg-primary text-base-yellow shadow-sm shadow-primary/20"
										: isDone
											? "bg-secondary-foreground/15 text-primary hover:bg-secondary-foreground/25"
											: "cursor-default text-primary/35",
								)}
							>
								<span
									className={cn(
										"flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border text-[11px] font-bold",
										isCurrent
											? "border-transparent bg-base-yellow text-primary"
											: isDone
												? "border-transparent bg-primary text-base-yellow"
												: "border-dashed border-primary/25 bg-secondary-foreground/5 text-primary/40",
									)}
								>
									{isDone ? (
										<IconCheck className="h-3.5 w-3.5" />
									) : (
										item.id
									)}
								</span>
								<span className="flex min-w-0 flex-col">
									<span className="text-[10px] font-semibold uppercase tracking-[0.14em] opacity-60">
										{String(index + 1).padStart(2, "0")}
									</span>
									<span className="truncate text-xs font-semibold sm:text-[13px]">
										{t(item.labelKey)}
									</span>
								</span>
							</button>
							{index < EXPRESSION_STEPS.length - 1 && (
								<span
									aria-hidden
									className={cn(
										"hidden h-px w-4 shrink-0 sm:block",
										item.id < step
											? "bg-primary/30"
											: "bg-primary/10",
									)}
								/>
							)}
						</li>
					);
				})}
			</ol>
		</nav>
	);
}
