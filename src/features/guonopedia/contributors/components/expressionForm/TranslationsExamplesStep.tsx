"use client";

import { useMemo } from "react";
import { useTranslation } from "react-i18next";
import {
	IconArrowRight,
	IconBook2,
	IconLanguage,
} from "@tabler/icons-react";
import { EXPRESSION_CREATION_LANGUAGE_OPTIONS } from "@/features/guonopedia/expressions/constants";
import type { ExpressionDraftController } from "../../expressionForm/useExpressionDraft";
import type { ExpressionStep } from "../../expressionForm/types";
import { ExampleCard } from "./ExampleCard";
import { TranslationCard } from "./TranslationCard";
import { AddButton, Panel, SectionHeading } from "./ui";

const TRANSLATIONS_STEP: ExpressionStep = 2;

/**
 * Translation and example authoring. This container only composes the two
 * panels; each card owns its field layout and validation lookups.
 */
export function TranslationsExamplesStep({
	draft,
}: {
	draft: ExpressionDraftController;
}) {
	const { t } = useTranslation("common");
	const {
		form,
		translationErrors,
		exampleErrors,
		showError,
		markTouched,
		addTranslation,
		updateTranslation,
		removeTranslation,
		addExample,
		updateExample,
		removeExample,
		addExampleTranslation,
		updateExampleTranslation,
		removeExampleTranslation,
	} = draft;

	const languageOptions = useMemo(
		() =>
			EXPRESSION_CREATION_LANGUAGE_OPTIONS.map((option) => ({
				value: option.value,
				label: t(option.labelKey),
			})),
		[t],
	);

	return (
		<div className="flex flex-col gap-6">
			<Panel>
				<SectionHeading
					icon={IconLanguage}
					title={t("expressionTranslationsTitle")}
					hint={t("expressionTranslationsHint")}
					badge={t("expressionTranslationRequiredBadge")}
				/>

				<p className="flex items-start gap-2 rounded-2xl border border-dashed border-primary/20 bg-secondary-foreground/5 px-4 py-3 text-xs leading-relaxed text-primary/65">
					<IconArrowRight className="mt-0.5 h-3.5 w-3.5 shrink-0" />
					{t("expressionTranslationWorkflowHint")}
				</p>

				{form.translations.some((entry) => entry.id) && (
					<p className="rounded-2xl border border-primary/20 bg-secondary-foreground/10 px-4 py-3 text-xs leading-relaxed text-primary/75">
						{t("expressionExistingTranslationsLocked")}
					</p>
				)}

				{form.translations.length === 0 && (
					<p className="rounded-2xl border border-dashed border-primary/20 bg-secondary-foreground/5 px-4 py-5 text-sm text-primary/55">
						{t("expressionNoTranslations")}
					</p>
				)}

				<div className="flex flex-col gap-5">
					{form.translations.map((entry, index) => (
						<TranslationCard
							key={index}
							entry={entry}
							index={index}
							step={TRANSLATIONS_STEP}
							source={form}
							languageOptions={languageOptions}
							translationErrors={translationErrors}
							showError={showError}
							markTouched={markTouched}
							onUpdate={(patch) => updateTranslation(index, patch)}
							onRemove={() => removeTranslation(index)}
						/>
					))}
				</div>

				<AddButton
					label={t("expressionAddTranslation")}
					onClick={() => addTranslation()}
				/>
			</Panel>

			<Panel>
				<SectionHeading
					icon={IconBook2}
					title={t("expressionExamplesTitle")}
					hint={t("expressionExamplesHint")}
					badge={t("optional")}
				/>

				<p className="flex items-start gap-2 rounded-2xl border border-dashed border-primary/20 bg-secondary-foreground/5 px-4 py-3 text-xs leading-relaxed text-primary/65">
					<IconArrowRight className="mt-0.5 h-3.5 w-3.5 shrink-0" />
					{t("expressionExampleWorkflowHint")}
				</p>

				{form.examples.length === 0 && (
					<p className="rounded-2xl border border-dashed border-primary/20 bg-secondary-foreground/5 px-4 py-5 text-sm text-primary/55">
						{t("expressionNoExamples")}
					</p>
				)}

				<div className="flex flex-col gap-5">
					{form.examples.map((entry, index) => (
						<ExampleCard
							key={index}
							entry={entry}
							index={index}
							step={TRANSLATIONS_STEP}
							languageOptions={languageOptions}
							exampleErrors={exampleErrors}
							showError={showError}
							markTouched={markTouched}
							onUpdate={(patch) => updateExample(index, patch)}
							onRemove={() => removeExample(index)}
							onUpdateTranslation={(translationIndex, patch) =>
								updateExampleTranslation(
									index,
									translationIndex,
									patch,
								)
							}
							onRemoveTranslation={(translationIndex) =>
								removeExampleTranslation(
									index,
									translationIndex,
								)
							}
							onAddTranslation={() =>
								addExampleTranslation(index)
							}
						/>
					))}
				</div>

				<AddButton
					label={t("expressionAddExample")}
					onClick={addExample}
				/>
			</Panel>

			<p className="text-xs text-primary/50">
				{t("expressionOptionalStepHint")}
			</p>
		</div>
	);
}
