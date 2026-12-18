"use client";

import { useMemo } from "react";
import { useTranslation } from "react-i18next";
import {
	IconLanguage,
	IconTrash,
} from "@tabler/icons-react";
import { cn } from "@/lib/utils";
import {
	EXPRESSION_EXAMPLE_TYPE_OPTIONS,
	getExpressionLanguageLabelKey,
} from "@/features/guonopedia/expressions/constants";
import type {
	ExampleDraft,
	ExampleTranslationDraft,
	ExpressionStep,
} from "../../expressionForm/types";
import { ExampleTranslationEditor } from "./ExampleTranslationEditor";
import { ExpressionSelect, Field, inputClassName } from "./fields";
import type { ExpressionSelectOption } from "./fields";
import { IndexBadge } from "./ui";

interface ExampleCardProps {
	entry: ExampleDraft;
	index: number;
	step: ExpressionStep;
	languageOptions: ExpressionSelectOption[];
	exampleErrors: Record<string, string>;
	showError: (field: string, step: ExpressionStep) => boolean;
	markTouched: (field: string) => void;
	onUpdate: (patch: Partial<ExampleDraft>) => void;
	onRemove: () => void;
	onUpdateTranslation: (
		translationIndex: number,
		patch: Partial<ExampleTranslationDraft>,
	) => void;
	onRemoveTranslation: (translationIndex: number) => void;
	onAddTranslation: () => void;
}

/**
 * One example card: source context/content on the left, existing and new
 * translations on the right. Existing translations stay read-only.
 */
export function ExampleCard({
	entry,
	index,
	step,
	languageOptions,
	exampleErrors,
	showError,
	markTouched,
	onUpdate,
	onRemove,
	onUpdateTranslation,
	onRemoveTranslation,
	onAddTranslation,
}: ExampleCardProps) {
	const { t } = useTranslation("common");
	const typeField = `example-${index}-type`;
	const contentField = `example-${index}-content`;
	const typeError = showError(typeField, step) && exampleErrors[typeField];
	const contentError =
		showError(contentField, step) && exampleErrors[contentField];
	const existingTranslations = entry.translations.filter(
		(translation) => translation.id,
	);
	const newTranslations = entry.translations.filter(
		(translation) => !translation.id,
	);

	const typeOptions = useMemo(
		() =>
			EXPRESSION_EXAMPLE_TYPE_OPTIONS.map((option) => ({
				value: option.value,
				label: t(option.labelKey),
			})),
		[t],
	);

	return (
		<div className="grid overflow-hidden rounded-2xl border border-primary/20 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
			<div className="flex flex-col gap-4 bg-secondary-foreground/5 p-4 sm:p-5">
				<div className="flex flex-wrap items-center justify-between gap-2">
					<div className="flex items-center gap-2.5">
						<IndexBadge value={index + 1} />
						<div className="flex flex-col">
							<span className="text-[10px] font-bold uppercase tracking-[0.14em] text-primary/45">
								{t("expressionExampleNumber", {
									number: index + 1,
								})}
							</span>
							<span className="text-sm font-semibold text-primary">
								{t("expressionExampleSourceTitle")}
							</span>
						</div>
					</div>
					<button
						type="button"
						onClick={onRemove}
						aria-label={t("removeLabel")}
						className="inline-flex items-center gap-1 rounded-full border border-red-200 bg-red-50 px-2.5 py-1 text-[11px] font-semibold text-red-600 transition-colors hover:bg-red-100"
					>
						<IconTrash className="h-3.5 w-3.5" />
						{t("removeLabel")}
					</button>
				</div>

				<Field
					id={typeField}
					label={t("expressionExampleContextLabel")}
					required
					hint={t("expressionExampleTypeHint")}
					error={typeError ? t(typeError) : undefined}
				>
					<ExpressionSelect
						id={typeField}
						value={entry.type}
						placeholder={t("expressionExampleTypeLabel")}
						options={typeOptions}
						onChange={(value) => onUpdate({ type: value })}
						onBlur={() => markTouched(typeField)}
						hasError={Boolean(typeError)}
					/>
				</Field>

				<Field
					id={contentField}
					label={t("expressionExampleContentLabel")}
					required
					hint={t("expressionExampleContentHint")}
					error={contentError ? t(contentError) : undefined}
				>
					<textarea
						id={contentField}
						rows={3}
						value={entry.content}
						onChange={(event) =>
							onUpdate({ content: event.target.value })
						}
						onBlur={() => markTouched(contentField)}
						placeholder={t("expressionExampleContentPlaceholder")}
						className={cn(
							inputClassName(Boolean(contentError)),
							"resize-y",
						)}
					/>
				</Field>
			</div>

			<div className="flex flex-col gap-3 bg-secondary-foreground/10 p-4 sm:p-5">
				<div className="flex flex-wrap items-center justify-between gap-2">
					<span className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-primary/55">
						<IconLanguage className="h-3.5 w-3.5" />
						{t("expressionExampleTargetTitle")}
					</span>
					{existingTranslations.length > 0 && (
						<span className="text-[10px] text-primary/40">
							{t("expressionExistingTranslationsLockedShort")}
						</span>
					)}
				</div>

				<p className="text-xs leading-relaxed text-primary/55">
					{t("expressionExampleTargetHint")}
				</p>

				{existingTranslations.length > 0 && (
					<ul className="flex flex-col gap-1.5">
						{existingTranslations.map((translation) => (
							<li
								key={translation.id ?? translation.language}
								className="flex flex-wrap items-baseline gap-1.5 rounded-xl border border-primary/10 bg-secondary-foreground/10 px-3 py-2 text-xs text-primary"
							>
								<span className="font-semibold">
									{t(
										getExpressionLanguageLabelKey(
											translation.language,
										),
									)}
								</span>
								<span className="break-words [overflow-wrap:anywhere]">
									{translation.content}
								</span>
							</li>
						))}
					</ul>
				)}

				{newTranslations.map((translation) => {
					const translationIndex =
						entry.translations.indexOf(translation);
					const fieldKey = `example-${index}-translation-${translationIndex}`;
					const languageField = `${fieldKey}-language`;
					const contentFieldKey = `${fieldKey}-content`;
					const languageError =
						showError(languageField, step) &&
						exampleErrors[languageField];
					const bodyError =
						showError(contentFieldKey, step) &&
						exampleErrors[contentFieldKey];

					return (
						<ExampleTranslationEditor
							key={translationIndex}
							fieldKey={fieldKey}
							translation={translation}
							languageOptions={languageOptions}
							languageError={languageError || undefined}
							contentError={bodyError || undefined}
							onChange={(patch) =>
								onUpdateTranslation(translationIndex, patch)
							}
							onRemove={() =>
								onRemoveTranslation(translationIndex)
							}
						/>
					);
				})}

				<button
					type="button"
					onClick={onAddTranslation}
					className="inline-flex w-fit items-center gap-1.5 rounded-full border border-dashed border-primary/30 bg-secondary-foreground/5 px-3 py-1.5 text-xs font-semibold text-primary transition-colors hover:border-primary/60 hover:bg-secondary-foreground/10"
				>
					<IconLanguage className="h-3.5 w-3.5" />
					{t("expressionAddExampleTranslation")}
				</button>
			</div>
		</div>
	);
}
