"use client";

import { useTranslation } from "react-i18next";
import type { ExpressionSelectOption } from "./expressionForm/fields";
import { ExpressionSelect } from "./expressionForm/fields";

interface ExpressionsWorkspaceFiltersProps {
	kind: string;
	status: string;
	allValue: string;
	kindOptions: ExpressionSelectOption[];
	statusOptions: ExpressionSelectOption[];
	allKindsLabel: string;
	allStatusesLabel: string;
	total: number;
	from: number;
	to: number;
	hasFilters: boolean;
	onKindChange: (value: string) => void;
	onStatusChange: (value: string) => void;
	onClear: () => void;
}

/** White filter card matching the other contributor scopes. */
export function ExpressionsWorkspaceFilters({
	kind,
	status,
	allValue,
	kindOptions,
	statusOptions,
	allKindsLabel,
	allStatusesLabel,
	total,
	from,
	to,
	hasFilters,
	onKindChange,
	onStatusChange,
	onClear,
}: ExpressionsWorkspaceFiltersProps) {
	const { t } = useTranslation("common");

	return (
		<section className="flex flex-col gap-4 rounded-2xl border border-[#0D4D4D]/10 bg-white p-4 sm:flex-row sm:items-end sm:justify-between sm:p-5">
			<div className="grid w-full grid-cols-1 gap-3 sm:max-w-xl sm:grid-cols-2">
				<div className="flex flex-col gap-1.5">
					<span className="text-xs font-semibold uppercase tracking-wide text-[#0D4D4D]/70">
						{t("expressionFilterKind")}
					</span>
					<ExpressionSelect
						id="expression-filter-kind"
						value={kind || allValue}
						placeholder={allKindsLabel}
						options={kindOptions}
						onChange={onKindChange}
					/>
				</div>

				<div className="flex flex-col gap-1.5">
					<span className="text-xs font-semibold uppercase tracking-wide text-[#0D4D4D]/70">
						{t("expressionFilterStatus")}
					</span>
					<ExpressionSelect
						id="expression-filter-status"
						value={status || allValue}
						placeholder={allStatusesLabel}
						options={statusOptions}
						onChange={onStatusChange}
					/>
				</div>
			</div>

			<div className="flex items-center gap-3">
				{total > 0 && (
					<span className="text-xs text-gray-500">
						{t("expressionsShowing", { from, to, total })}
					</span>
				)}
				{hasFilters && (
					<button
						type="button"
						onClick={onClear}
						className="inline-flex items-center gap-1.5 rounded-full border border-[#0D4D4D]/20 px-3.5 py-2 text-xs font-semibold text-[#0D4D4D] transition-colors hover:border-[#0D4D4D]/40 hover:bg-[#F2FEFF]"
					>
						{t("clearFilters")}
					</button>
				)}
			</div>
		</section>
	);
}
