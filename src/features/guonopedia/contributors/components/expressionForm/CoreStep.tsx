"use client";

import { useTranslation } from "react-i18next";
import { IconTrash } from "@tabler/icons-react";
import { cn } from "@/lib/utils";
import { EXPRESSION_KIND_OPTIONS } from "@/features/guonopedia/expressions/constants";
import type { ExpressionDraftController } from "../../expressionForm/useExpressionDraft";
import { ExpressionSelect, Field, inputClassName } from "./fields";

export function CoreStep({ draft }: { draft: ExpressionDraftController }) {
	const { t } = useTranslation("common");
	const {
		form,
		update,
		coreErrors,
		showError,
		markTouched,
		addVariant,
		handleVariantKeyDown,
		removeVariant,
	} = draft;
	const step = 1;

	return (
		<div className="flex flex-col gap-5">
			<Field
				id="expression-text"
				label={t("expressionTextLabel")}
				required
				hint={t("expressionTextHint")}
				error={
					showError("text", step) && coreErrors.text
						? t(coreErrors.text)
						: undefined
				}
			>
				<textarea
					id="expression-text"
					rows={3}
					value={form.text}
					onChange={(event) => update("text", event.target.value)}
					onBlur={() => markTouched("text")}
					placeholder={t("expressionTextPlaceholder")}
					className={cn(inputClassName(Boolean(coreErrors.text)), "resize-y")}
				/>
			</Field>

			<div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
				<Field
					id="expression-kind"
					label={t("expressionKindLabel")}
					required
					error={
						showError("kind", step) && coreErrors.kind
							? t(coreErrors.kind)
							: undefined
					}
				>
					<ExpressionSelect
						id="expression-kind"
						value={form.kind}
						placeholder={t("expressionKindLabel")}
						options={EXPRESSION_KIND_OPTIONS.map((option) => ({
							value: option.value,
							label: t(option.labelKey),
						}))}
						onChange={(value) => update("kind", value)}
						onBlur={() => markTouched("kind")}
						hasError={Boolean(coreErrors.kind)}
					/>
				</Field>

				<Field id="expression-region" label={t("regionLabel")} optional>
					<input
						id="expression-region"
						value={form.region}
						onChange={(event) => update("region", event.target.value)}
						placeholder={t("expressionRegionPlaceholder")}
						className={inputClassName()}
					/>
				</Field>
			</div>

			<Field
				id="expression-meaning"
				label={t("expressionMeaningLabel")}
				required
				hint={t("expressionMeaningHint")}
				error={
					showError("meaning", step) && coreErrors.meaning
						? t(coreErrors.meaning)
						: undefined
				}
			>
				<textarea
					id="expression-meaning"
					rows={3}
					value={form.meaning}
					onChange={(event) => update("meaning", event.target.value)}
					onBlur={() => markTouched("meaning")}
					placeholder={t("expressionMeaningPlaceholder")}
					className={cn(
						inputClassName(Boolean(coreErrors.meaning)),
						"resize-y",
					)}
				/>
			</Field>

			{form.kind === "riddle" && (
				<Field
					id="expression-answer"
					label={t("expressionAnswerLabel")}
					optional
					hint={t("expressionAnswerHint")}
				>
					<input
						id="expression-answer"
						value={form.answer}
						onChange={(event) => update("answer", event.target.value)}
						placeholder={t("expressionAnswerPlaceholder")}
						className={inputClassName()}
					/>
				</Field>
			)}

			<Field id="expression-variants" label={t("expressionVariantsLabel")} optional>
				<div className="flex flex-col gap-2">
					{form.variants.length > 0 && (
						<div className="flex flex-wrap gap-1.5">
							{form.variants.map((variant) => (
								<span
									key={variant}
									className="inline-flex items-center gap-1 rounded-full border border-[#0D4D4D]/15 bg-white px-2.5 py-1 text-xs font-medium text-[#0D4D4D]"
								>
									{variant}
									<button
										type="button"
										onClick={() => removeVariant(variant)}
										aria-label={`${t("removeLabel")} ${variant}`}
										className="rounded-full p-0.5 hover:bg-[#0D4D4D]/10"
									>
										<IconTrash className="h-3 w-3" />
									</button>
								</span>
							))}
						</div>
					)}
					<input
						id="expression-variants"
						value={form.variantInput}
						onChange={(event) =>
							update("variantInput", event.target.value)
						}
						onKeyDown={handleVariantKeyDown}
						onBlur={addVariant}
						placeholder={t("expressionVariantPlaceholder")}
						className={inputClassName()}
					/>
					<p className="text-xs text-[#0D4D4D]/60">
						{t("expressionVariantsHint")}
					</p>
				</div>
			</Field>
		</div>
	);
}
