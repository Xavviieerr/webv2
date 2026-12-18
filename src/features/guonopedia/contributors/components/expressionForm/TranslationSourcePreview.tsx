"use client";

import { useTranslation } from "react-i18next";

interface TranslationSourcePreviewProps {
	text: string;
	meaning: string;
	answer: string;
	variants: string[];
}

/**
 * Left column shared by repeatable translation cards: the English content
 * being translated, so the contributor always sees source next to target.
 */
export function TranslationSourcePreview({
	text,
	meaning,
	answer,
	variants,
}: TranslationSourcePreviewProps) {
	const { t } = useTranslation("common");

	return (
		<div className="flex flex-col gap-3 bg-secondary-foreground/5 p-4 sm:p-5">
			<span className="w-fit rounded-xl border border-dashed border-primary/25 bg-primary/10 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.14em] text-primary/70">
				{t("expressionTranslationSourceLabel")}
			</span>
			<p className="break-words text-base font-semibold leading-relaxed text-primary [overflow-wrap:anywhere]">
				{text || t("expressionSourceEmptyHint")}
			</p>
			{meaning && (
				<div className="flex flex-col gap-0.5">
					<span className="text-[10px] font-bold uppercase tracking-[0.14em] text-primary/45">
						{t("expressionMeaningLabel")}
					</span>
					<p className="break-words text-xs leading-relaxed text-primary/65 [overflow-wrap:anywhere]">
						{meaning}
					</p>
				</div>
			)}
			{answer && (
				<div className="flex flex-col gap-0.5">
					<span className="text-[10px] font-bold uppercase tracking-[0.14em] text-primary/45">
						{t("expressionAnswerLabel")}
					</span>
					<p className="break-words text-xs leading-relaxed text-primary/65 [overflow-wrap:anywhere]">
						{answer}
					</p>
				</div>
			)}
			{variants.length > 0 && (
				<div className="flex flex-col gap-1.5">
					<span className="text-[10px] font-bold uppercase tracking-[0.14em] text-primary/45">
						{t("expressionVariantsLabel")}
					</span>
					<div className="flex flex-wrap gap-1.5">
						{variants.map((variant) => (
							<span
								key={variant}
								className="rounded-full border border-primary/15 bg-primary/5 px-2.5 py-0.5 text-[11px] text-primary/70"
							>
								{variant}
							</span>
						))}
					</div>
				</div>
			)}
		</div>
	);
}
