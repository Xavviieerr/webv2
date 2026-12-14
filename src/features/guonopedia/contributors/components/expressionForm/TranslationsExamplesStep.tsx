"use client";

import { useTranslation } from "react-i18next";
import { IconPlus, IconTrash } from "@tabler/icons-react";
import { cn } from "@/lib/utils";
import {
	EXPRESSION_EXAMPLE_TYPE_OPTIONS,
	EXPRESSION_LANGUAGE_OPTIONS,
} from "@/features/guonopedia/expressions/constants";
import type { ExpressionDraftController } from "../../expressionForm/useExpressionDraft";
import { ExpressionSelect, Field, inputClassName } from "./fields";

export function TranslationsExamplesStep({
	draft,
}: {
	draft: ExpressionDraftController;
}) {
	const { t } = useTranslation("common");
	const {
		form,
		update,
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
	} = draft;
	const step = 2;

	return (
		<div className="flex flex-col gap-7">
			<section className="flex flex-col gap-4">
				<div className="flex flex-col gap-1">
					<h3 className="text-base font-semibold text-[#0D4D4D]">
						{t("expressionTranslationsTitle")}
					</h3>
					<p className="text-sm text-[#0D4D4D]/70">
						{t("expressionTranslationsHint")}
					</p>
				</div>

				{form.translations.some((entry) => entry.id) && (
					<p className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-xs leading-relaxed text-amber-800">
						{t("expressionExistingTranslationsLocked")}
					</p>
				)}

				{form.translations.map((entry, index) => {
					const isLocked = Boolean(entry.id);

					return (
					<div
						key={index}
						className="flex flex-col gap-4 rounded-xl border border-[#0D4D4D]/10 bg-white p-4"
					>
						<div className="flex items-center justify-between gap-2">
							<span className="text-xs font-bold uppercase tracking-[0.14em] text-[#0D4D4D]/50">
								{t("expressionTranslationNumber", {
									number: index + 1,
								})}
							</span>
							{form.translations.length > 1 && !isLocked && (
								<button
									type="button"
									onClick={() => removeTranslation(index)}
									className="inline-flex items-center gap-1 text-xs font-semibold text-red-600 hover:underline"
								>
									<IconTrash className="h-3.5 w-3.5" />
									{t("removeLabel")}
								</button>
							)}
						</div>

						<div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
							<Field
								id={`expression-translation-language-${index}`}
								label={t("expressionLanguageLabel")}
								required
								error={
									showError(
										`translation-${index}-language`,
										step,
									) && translationErrors[`translation-${index}-language`]
										? t(
												translationErrors[
													`translation-${index}-language`
												],
											)
										: undefined
								}
							>
								<ExpressionSelect
									id={`expression-translation-language-${index}`}
									value={entry.language}
									placeholder={t("expressionLanguageLabel")}
									options={EXPRESSION_LANGUAGE_OPTIONS.map(
										(option) => ({
											value: option.value,
											label: t(option.labelKey),
										}),
									)}
									onChange={(value) =>
										updateTranslation(index, {
											language: value,
										})
									}
									onBlur={() =>
										markTouched(
											`translation-${index}-language`,
										)
									}
									hasError={Boolean(
										translationErrors[
											`translation-${index}-language`
										],
									)}
									disabled={isLocked}
								/>
								{entry.language === "english" && (
									<p className="text-xs text-[#0D4D4D]/60">
										{t("expressionEnglishRequiredHint")}
									</p>
								)}
							</Field>

							<Field
								id={`expression-translation-literal-${index}`}
								label={t("expressionLiteralTranslationLabel")}
								optional
							>
								<input
									id={`expression-translation-literal-${index}`}
									value={entry.literalTranslation}
									disabled={isLocked}
									onChange={(event) =>
										updateTranslation(index, {
											literalTranslation:
												event.target.value,
										})
									}
									placeholder={t(
										"expressionLiteralTranslationPlaceholder",
									)}
									className={cn(
										inputClassName(),
										isLocked &&
											"cursor-not-allowed bg-gray-100 text-gray-500",
									)}
								/>
							</Field>
						</div>

						<Field
							id={`expression-translation-meaning-${index}`}
							label={t("expressionTranslationMeaningLabel")}
							required
							error={
								showError(
									`translation-${index}-meaning`,
									step,
								) && translationErrors[`translation-${index}-meaning`]
									? t(
											translationErrors[
												`translation-${index}-meaning`
											],
										)
									: undefined
							}
						>
							<textarea
								id={`expression-translation-meaning-${index}`}
								rows={2}
								value={entry.meaning}
								disabled={isLocked}
								onChange={(event) =>
									updateTranslation(index, {
										meaning: event.target.value,
									})
								}
								onBlur={() =>
									markTouched(
										`translation-${index}-meaning`,
									)
								}
								placeholder={t(
									"expressionTranslationMeaningPlaceholder",
								)}
								className={cn(
									inputClassName(
										Boolean(
											translationErrors[
												`translation-${index}-meaning`
											],
										),
									),
									"resize-y",
									isLocked &&
										"cursor-not-allowed bg-gray-100 text-gray-500",
								)}
							/>
						</Field>

						{form.kind === "riddle" && (
							<Field
								id={`expression-translation-answer-${index}`}
								label={t("expressionTranslationAnswerLabel")}
								optional
							>
								<input
									id={`expression-translation-answer-${index}`}
									value={entry.answer}
									disabled={isLocked}
									onChange={(event) =>
										updateTranslation(index, {
											answer: event.target.value,
										})
									}
									placeholder={t(
										"expressionTranslationAnswerPlaceholder",
									)}
									className={cn(
										inputClassName(),
										isLocked &&
											"cursor-not-allowed bg-gray-100 text-gray-500",
									)}
								/>
							</Field>
						)}
					</div>
					);
				})}

				<button
					type="button"
					onClick={addTranslation}
					className="inline-flex w-fit items-center gap-2 rounded-full border border-[#0D4D4D]/20 bg-white px-4 py-2 text-xs font-semibold text-[#0D4D4D] transition-colors hover:border-[#0D4D4D]/40"
				>
					<IconPlus className="h-3.5 w-3.5" />
					{t("expressionAddTranslation")}
				</button>
			</section>

			<div className="border-t border-[#0D4D4D]/10" />

			<section className="flex flex-col gap-4">
				<div className="flex flex-col gap-1">
					<h3 className="text-base font-semibold text-[#0D4D4D]">
						{t("expressionExamplesTitle")}
					</h3>
					<p className="text-sm text-[#0D4D4D]/70">
						{t("expressionExamplesHint")}
					</p>
				</div>

				{form.examples.length === 0 && (
					<p className="text-sm text-[#0D4D4D]/60">
						{t("expressionNoExamples")}
					</p>
				)}

				{form.examples.map((entry, index) => (
					<div
						key={index}
						className="flex flex-col gap-4 rounded-xl border border-[#0D4D4D]/10 bg-white p-4"
					>
						<div className="flex items-center justify-between gap-2">
							<span className="text-xs font-bold uppercase tracking-[0.14em] text-[#0D4D4D]/50">
								{t("expressionExampleNumber", {
									number: index + 1,
								})}
							</span>
							<button
								type="button"
								onClick={() => removeExample(index)}
								className="inline-flex items-center gap-1 text-xs font-semibold text-red-600 hover:underline"
							>
								<IconTrash className="h-3.5 w-3.5" />
								{t("removeLabel")}
							</button>
						</div>

						<Field
							id={`expression-example-type-${index}`}
							label={t("expressionExampleTypeLabel")}
							required
							error={
								showError(`example-${index}-type`, step) &&
								exampleErrors[`example-${index}-type`]
									? t(exampleErrors[`example-${index}-type`])
									: undefined
							}
						>
							<ExpressionSelect
								id={`expression-example-type-${index}`}
								value={entry.type}
								placeholder={t("expressionExampleTypeLabel")}
								options={EXPRESSION_EXAMPLE_TYPE_OPTIONS.map(
									(option) => ({
										value: option.value,
										label: t(option.labelKey),
									}),
								)}
								onChange={(value) =>
									updateExample(index, { type: value })
								}
								onBlur={() =>
									markTouched(`example-${index}-type`)
								}
								hasError={Boolean(
									exampleErrors[`example-${index}-type`],
								)}
							/>
						</Field>

						<Field
							id={`expression-example-content-${index}`}
							label={t("expressionExampleContentLabel")}
							required
							error={
								showError(`example-${index}-content`, step) &&
								exampleErrors[`example-${index}-content`]
									? t(
											exampleErrors[
												`example-${index}-content`
											],
										)
									: undefined
							}
						>
							<textarea
								id={`expression-example-content-${index}`}
								rows={2}
								value={entry.content}
								onChange={(event) =>
									updateExample(index, {
										content: event.target.value,
									})
								}
								onBlur={() =>
									markTouched(`example-${index}-content`)
								}
								placeholder={t(
									"expressionExampleContentPlaceholder",
								)}
								className={cn(
									inputClassName(
										Boolean(
											exampleErrors[
												`example-${index}-content`
											],
										),
									),
									"resize-y",
								)}
							/>
						</Field>
					</div>
				))}

				<button
					type="button"
					onClick={addExample}
					className="inline-flex w-fit items-center gap-2 rounded-full border border-[#0D4D4D]/20 bg-white px-4 py-2 text-xs font-semibold text-[#0D4D4D] transition-colors hover:border-[#0D4D4D]/40"
				>
					<IconPlus className="h-3.5 w-3.5" />
					{t("expressionAddExample")}
				</button>
			</section>

			<p className="text-xs text-[#0D4D4D]/60">
				{t("expressionOptionalStepHint")}
			</p>
		</div>
	);
}
