"use client";

import { useTranslation } from "react-i18next";
import {
	getExpressionExampleTypeLabelKey,
	getExpressionLanguageLabelKey,
} from "@/features/guonopedia/expressions/constants";
import type { ExampleDraft, TranslationDraft } from "../../../expressionForm/types";
import { ReviewSection, ReviewSubheading } from "./ReviewPrimitives";

export function ReviewContentSection({
	translations,
	examples,
	onEdit,
	editLabel,
}: {
	translations: TranslationDraft[];
	examples: ExampleDraft[];
	onEdit: () => void;
	editLabel: string;
}) {
	const { t } = useTranslation("common");

	return (
		<ReviewSection
			title={t("expressionStepTranslations")}
			onEdit={onEdit}
			editLabel={editLabel}
		>
			<div className="flex flex-col gap-2">
				<ReviewSubheading>
					{t("expressionTranslationsTitle")}
				</ReviewSubheading>
				{translations.length === 0 ? (
					<p className="text-sm text-primary/60">
						{t("expressionNoTranslations")}
					</p>
				) : (
					<ul className="flex flex-col divide-y divide-[#0D4D4D]/10">
						{translations.map((entry, index) => (
							<li
								key={`${entry.language}-${index}`}
								className="flex flex-col gap-0.5 py-2 first:pt-0 last:pb-0"
							>
								<span className="text-[11px] font-semibold uppercase tracking-wide text-primary/50">
									{t(
										getExpressionLanguageLabelKey(
											entry.language,
										),
									)}
								</span>
								<span className="break-words text-sm text-primary [overflow-wrap:anywhere]">
									{entry.meaning}
								</span>
								{entry.literalTranslation && (
									<span className="text-xs text-primary/60">
										{t("expressionLiteralShort", {
											value: entry.literalTranslation,
										})}
									</span>
								)}
							</li>
						))}
					</ul>
				)}
			</div>

			<div className="border-t border-primary/10" />

			<div className="flex flex-col gap-2">
				<ReviewSubheading>
					{t("expressionExamplesTitle")}
				</ReviewSubheading>
				{examples.length === 0 ? (
					<p className="text-sm text-primary/60">
						{t("expressionNoExamples")}
					</p>
				) : (
					<ul className="flex flex-col divide-y divide-[#0D4D4D]/10">
						{examples.map((entry, index) => (
							<li
								key={`${entry.type}-${index}`}
								className="flex flex-col gap-0.5 py-2 first:pt-0 last:pb-0"
							>
								<span className="text-[11px] font-semibold uppercase tracking-wide text-primary/50">
									{t(
										getExpressionExampleTypeLabelKey(
											entry.type,
										),
									)}
								</span>
								<span className="break-words text-sm text-primary [overflow-wrap:anywhere]">
									{entry.content}
								</span>
							</li>
						))}
					</ul>
				)}
			</div>
		</ReviewSection>
	);
}
