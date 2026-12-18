"use client";

import { useTranslation } from "react-i18next";
import {
	IconLanguage,
	IconLink,
	IconTrash,
} from "@tabler/icons-react";
import { getExpressionLanguageLabelKey } from "@/features/guonopedia/expressions/constants";
import type {
	ExpressionStep,
	WordDraft,
	WordTranslationDraft,
} from "../../expressionForm/types";
import { Field, inputClassName } from "./fields";
import { IndexBadge } from "./ui";
import { WordLinkPicker } from "./WordLinkPicker";
import { WordTranslationEditor } from "./WordTranslationEditor";
import type { ExpressionSelectOption } from "./fields";

interface WordCardProps {
	index: number;
	entry: WordDraft;
	step: ExpressionStep;
	languageOptions: ExpressionSelectOption[];
	wordErrors: Record<string, string>;
	showError: (field: string, step: ExpressionStep) => boolean;
	markTouched: (field: string) => void;
	onUpdate: (patch: Partial<WordDraft>) => void;
	onRemove: () => void;
	onUpdateTranslation: (
		translationIndex: number,
		patch: Partial<WordTranslationDraft>,
	) => void;
	onRemoveTranslation: (translationIndex: number) => void;
	onAddTranslation: () => void;
}

/**
 * One word entry: the source word on the left, its translations on the right.
 * Existing translations are read-only until the mutation routes are fixed.
 */
export function WordCard({
	index,
	entry,
	step,
	languageOptions,
	wordErrors,
	showError,
	markTouched,
	onUpdate,
	onRemove,
	onUpdateTranslation,
	onRemoveTranslation,
	onAddTranslation,
}: WordCardProps) {
	const { t } = useTranslation("common");
	const existingTranslations = entry.translations.filter(
		(translation) => translation.id,
	);
	const newTranslations = entry.translations.filter(
		(translation) => !translation.id,
	);
	const wordField = `word-${index}-word`;
	const linkField = `word-${index}-linkedWordId`;
	const wordError = showError(wordField, step) && wordErrors[wordField];
	const linkError = showError(linkField, step) && wordErrors[linkField];

	return (
		<div className="grid overflow-hidden rounded-2xl border border-primary/20 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
			<div className="flex flex-col gap-4 bg-secondary-foreground/5 p-4 sm:p-5">
				<div className="flex flex-wrap items-center justify-between gap-2">
					<div className="flex items-center gap-2.5">
						<IndexBadge value={index + 1} />
						<div className="flex flex-col">
							<span className="text-[10px] font-bold uppercase tracking-[0.14em] text-primary/45">
								{t("expressionWordNumber", { number: index + 1 })}
							</span>
							<span className="text-sm font-semibold text-primary">
								{t("expressionWordSourceTitle")}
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
					id={`expression-word-${index}`}
					label={t("expressionWordLabel")}
					required
					hint={t("expressionWordPickerHint")}
					error={wordError ? t(wordError) : undefined}
				>
					<WordLinkPicker
						id={`expression-word-${index}`}
						value={entry.word}
						hasError={Boolean(wordError)}
						onChange={(value) =>
							onUpdate({ word: value, linkedWordId: "" })
						}
						onSelect={(word, wordId) =>
							onUpdate({ word, linkedWordId: wordId ?? "" })
						}
						onBlur={() => markTouched(wordField)}
					/>
					{entry.linkedWordId && (
						<p className="inline-flex items-center gap-1 text-xs font-medium text-emerald-700">
							<IconLink className="h-3 w-3" />
							{t("expressionWordLinked")}
						</p>
					)}
					{linkError && (
						<p className="text-xs font-medium text-red-600">
							{t(linkError)}
						</p>
					)}
				</Field>

				<Field
					id={`expression-word-pronunciation-${index}`}
					label={t("pronunciation")}
					optional
					hint={t("expressionWordPronunciationHint")}
				>
					<input
						id={`expression-word-pronunciation-${index}`}
						value={entry.pronunciation}
						onChange={(event) =>
							onUpdate({ pronunciation: event.target.value })
						}
						placeholder={t("expressionWordPronunciationPlaceholder")}
						className={inputClassName()}
					/>
				</Field>
			</div>

			<div className="flex flex-col gap-3 bg-secondary-foreground/10 p-4 sm:p-5">
				<div className="flex flex-wrap items-center justify-between gap-2">
					<span className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-primary/55">
						<IconLanguage className="h-3.5 w-3.5" />
						{t("expressionWordTargetTitle")}
					</span>
					{existingTranslations.length > 0 && (
						<span className="text-[10px] text-primary/40">
							{t("expressionExistingTranslationsLockedShort")}
						</span>
					)}
				</div>

				<p className="text-xs leading-relaxed text-primary/55">
					{t("expressionWordTargetHint")}
				</p>

				{existingTranslations.length > 0 && (
					<ul className="flex flex-wrap gap-1.5">
						{existingTranslations.map((translation) => (
							<li
								key={translation.id ?? translation.language}
								className="rounded-full border border-primary/10 bg-secondary-foreground/10 px-3 py-1 text-xs text-primary"
							>
								<span className="font-semibold">
									{t(
										getExpressionLanguageLabelKey(
											translation.language,
										),
									)}
								</span>
								{": "}
								{translation.gloss}
							</li>
						))}
					</ul>
				)}

				{newTranslations.map((translation) => {
					const translationIndex =
						entry.translations.indexOf(translation);
					const fieldKey = `word-${index}-translation-${translationIndex}`;
					const languageField = `${fieldKey}-language`;
					const glossField = `${fieldKey}-gloss`;
					const languageError =
						showError(languageField, step) &&
						wordErrors[languageField];
					const glossError =
						showError(glossField, step) && wordErrors[glossField];

					return (
						<WordTranslationEditor
							key={translationIndex}
							fieldKey={fieldKey}
							translation={translation}
							languageOptions={languageOptions}
							languageError={languageError || undefined}
							glossError={glossError || undefined}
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
					{t("expressionAddWordTranslation")}
				</button>
			</div>
		</div>
	);
}
