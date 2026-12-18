"use client";

import { useMemo } from "react";
import { useTranslation } from "react-i18next";
import { IconTrash } from "@tabler/icons-react";
import { cn } from "@/lib/utils";
import { getExpressionLanguageLabelKey } from "@/features/guonopedia/expressions/constants";
import type {
	ExpressionFormState,
	ExpressionStep,
	TranslationDraft,
} from "../../expressionForm/types";
import { ExpressionSelect, Field, inputClassName } from "./fields";
import type { ExpressionSelectOption } from "./fields";
import { IndexBadge } from "./ui";
import { TranslationSourcePreview } from "./TranslationSourcePreview";

interface TranslationCardProps {
	entry: TranslationDraft;
	index: number;
	step: ExpressionStep;
	source: Pick<
		ExpressionFormState,
		"text" | "meaning" | "answer" | "kind" | "variants"
	>;
	languageOptions: ExpressionSelectOption[];
	translationErrors: Record<string, string>;
	showError: (field: string, step: ExpressionStep) => boolean;
	markTouched: (field: string) => void;
	onUpdate: (patch: Partial<TranslationDraft>) => void;
	onRemove: () => void;
}

/** One translation authoring card, pairing source text with target fields. */
export function TranslationCard({
	entry,
	index,
	step,
	source,
	languageOptions,
	translationErrors,
	showError,
	markTouched,
	onUpdate,
	onRemove,
}: TranslationCardProps) {
	const { t } = useTranslation("common");
	const isLocked = Boolean(entry.id);
	const languageField = `translation-${index}-language`;
	const meaningField = `translation-${index}-meaning`;
	const languageError =
		showError(languageField, step) && translationErrors[languageField];
	const meaningError =
		showError(meaningField, step) && translationErrors[meaningField];
	const languageLabel = entry.language
		? t(getExpressionLanguageLabelKey(entry.language))
		: t("expressionSelectedLanguage");

	// Creation only offers English and Korean. A saved translation in another
	// language still needs its current value in the disabled select so it
	// displays correctly instead of falling back to the placeholder.
	const selectOptions = useMemo(() => {
		if (!isLocked || !entry.language) return languageOptions;
		if (languageOptions.some((option) => option.value === entry.language)) {
			return languageOptions;
		}
		return [
			...languageOptions,
			{
				value: entry.language,
				label: t(getExpressionLanguageLabelKey(entry.language)),
			},
		];
	}, [entry.language, isLocked, languageOptions, t]);

	return (
		<div className="grid overflow-hidden rounded-2xl border border-primary/20 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
			<TranslationSourcePreview
				text={source.text}
				meaning={source.meaning}
				answer={source.kind === "riddle" ? source.answer : ""}
				variants={source.variants}
			/>

			<div className="flex flex-col gap-4 bg-secondary-foreground/10 p-4 sm:p-5">
				<div className="flex flex-wrap items-start justify-between gap-3">
					<div className="flex items-center gap-2.5">
						<IndexBadge value={index + 1} />
						<div className="flex flex-col">
							<span className="text-[10px] font-bold uppercase tracking-[0.14em] text-primary/45">
								{t("expressionTranslationTargetLabel")}
							</span>
							<span className="text-sm font-semibold text-primary">
								{languageLabel}
							</span>
						</div>
					</div>
					{!isLocked && (
						<button
							type="button"
							onClick={onRemove}
							aria-label={t("removeLabel")}
							className="inline-flex items-center gap-1 rounded-full border border-red-200 bg-red-50 px-2.5 py-1 text-[11px] font-semibold text-red-600 transition-colors hover:bg-red-100"
						>
							<IconTrash className="h-3.5 w-3.5" />
							{t("removeLabel")}
						</button>
					)}
				</div>

				<Field
					id={languageField}
					label={t("expressionTargetLanguageLabel")}
					required
					error={languageError ? t(languageError) : undefined}
				>
					<ExpressionSelect
						id={languageField}
						value={entry.language}
						placeholder={t("expressionLanguageLabel")}
						options={selectOptions}
						onChange={(value) => onUpdate({ language: value })}
						onBlur={() => markTouched(languageField)}
						hasError={Boolean(languageError)}
						disabled={isLocked}
					/>
				</Field>

				<Field
					id={meaningField}
					label={t("expressionTranslationMeaningIn", {
						language: languageLabel,
					})}
					required
					hint={t("expressionTranslationMeaningHint", {
						language: languageLabel,
					})}
					error={meaningError ? t(meaningError) : undefined}
				>
					<textarea
						id={meaningField}
						rows={2}
						value={entry.meaning}
						disabled={isLocked}
						onChange={(event) =>
							onUpdate({ meaning: event.target.value })
						}
						onBlur={() => markTouched(meaningField)}
						placeholder={t(
							"expressionTranslationMeaningPlaceholder",
						)}
						className={cn(
							inputClassName(Boolean(meaningError)),
							"resize-y",
							isLocked && "cursor-not-allowed opacity-60",
						)}
					/>
				</Field>

				<Field
					id={`expression-translation-literal-${index}`}
					label={t("expressionTranslationLiteralLabel")}
					optional
					hint={t("expressionTranslationLiteralHint", {
						language: languageLabel,
					})}
				>
					<input
						id={`expression-translation-literal-${index}`}
						value={entry.literalTranslation}
						disabled={isLocked}
						onChange={(event) =>
							onUpdate({
								literalTranslation: event.target.value,
							})
						}
						placeholder={t("expressionLiteralTranslationPlaceholder")}
						className={cn(
							inputClassName(),
							isLocked && "cursor-not-allowed opacity-60",
						)}
					/>
				</Field>

				{source.kind === "riddle" && (
					<Field
						id={`expression-translation-answer-${index}`}
						label={t("expressionTranslationAnswerIn", {
							language: languageLabel,
						})}
						optional
						hint={t("expressionTranslationAnswerHint", {
							language: languageLabel,
						})}
					>
						<input
							id={`expression-translation-answer-${index}`}
							value={entry.answer}
							disabled={isLocked}
							onChange={(event) =>
								onUpdate({ answer: event.target.value })
							}
							placeholder={t(
								"expressionTranslationAnswerPlaceholder",
							)}
							className={cn(
								inputClassName(),
								isLocked && "cursor-not-allowed opacity-60",
							)}
						/>
					</Field>
				)}

				{isLocked && (
					<p className="text-[11px] text-primary/45">
						{t("expressionExistingTranslationsLockedShort")}
					</p>
				)}
			</div>
		</div>
	);
}
