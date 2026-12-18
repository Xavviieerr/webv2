"use client";

import { useTranslation } from "react-i18next";
import {
	IconLanguage,
	IconMessage,
	IconPencil,
	IconTag,
	IconTrash,
} from "@tabler/icons-react";
import { cn } from "@/lib/utils";
import { EXPRESSION_KIND_OPTIONS } from "@/features/guonopedia/expressions/constants";
import type { ExpressionDraftController } from "../../expressionForm/useExpressionDraft";
import { ExpressionSelect, Field, inputClassName } from "./fields";
import { Panel, SectionHeading } from "./ui";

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

	const textError = showError("text", step) && Boolean(coreErrors.text);
	const kindError = showError("kind", step) && Boolean(coreErrors.kind);
	const meaningError = showError("meaning", step) && Boolean(coreErrors.meaning);

	return (
		<div className="flex flex-col gap-5">
			<Panel className="bg-secondary-foreground/10">
				<SectionHeading
					icon={IconMessage}
					title={t("expressionTextLabel")}
					hint={t("expressionTextHint")}
					badge={t("expressionSourceBadge")}
				/>
				<Field
					id="expression-text"
					label={t("expressionTextLabel")}
					required
					error={
						textError && coreErrors.text
							? t(coreErrors.text)
							: undefined
					}
				>
					<textarea
						id="expression-text"
						rows={4}
						value={form.text}
						onChange={(event) => update("text", event.target.value)}
						onBlur={() => markTouched("text")}
						placeholder={t("expressionTextPlaceholder")}
						className={cn(
							inputClassName(textError),
							"resize-y text-base leading-relaxed",
						)}
					/>
				</Field>

				<div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
					<Field
						id="expression-kind"
						label={t("expressionKindLabel")}
						required
						error={
							kindError && coreErrors.kind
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
							hasError={kindError}
						/>
					</Field>

					<Field id="expression-region" label={t("regionLabel")} optional>
						<input
							id="expression-region"
							value={form.region}
							onChange={(event) =>
								update("region", event.target.value)
							}
							placeholder={t("expressionRegionPlaceholder")}
							className={inputClassName()}
						/>
					</Field>
				</div>
			</Panel>

			<Panel className="bg-secondary-foreground/10">
				<SectionHeading
					icon={IconLanguage}
					title={t("expressionMeaningLabel")}
					hint={t("expressionMeaningHint")}
				/>
				<Field
					id="expression-meaning"
					label={t("expressionMeaningLabel")}
					required
					error={
						meaningError && coreErrors.meaning
							? t(coreErrors.meaning)
							: undefined
					}
				>
					<textarea
						id="expression-meaning"
						rows={3}
						value={form.meaning}
						onChange={(event) =>
							update("meaning", event.target.value)
						}
						onBlur={() => markTouched("meaning")}
						placeholder={t("expressionMeaningPlaceholder")}
						className={cn(
							inputClassName(meaningError),
							"resize-y leading-relaxed",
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
							onChange={(event) =>
								update("answer", event.target.value)
							}
							placeholder={t("expressionAnswerPlaceholder")}
							className={inputClassName()}
						/>
					</Field>
				)}
			</Panel>

			<Panel className="bg-secondary-foreground/5">
				<SectionHeading
					icon={IconTag}
					title={t("expressionVariantsLabel")}
					hint={t("expressionVariantsHint")}
					badge={t("optional")}
				/>
				<Field
					id="expression-variants"
					label={t("expressionVariantPlaceholder")}
					optional
				>
					<div className="flex flex-col gap-3">
						{form.variants.length > 0 && (
							<div className="flex flex-wrap gap-2">
								{form.variants.map((variant) => (
									<span
										key={variant}
										className="inline-flex items-center gap-1.5 rounded-full border border-dashed border-primary/25 bg-secondary-foreground/15 px-3 py-1.5 text-xs font-medium text-primary"
									>
										{variant}
										<button
											type="button"
											onClick={() => removeVariant(variant)}
											aria-label={`${t("removeLabel")} ${variant}`}
											className="rounded-full p-0.5 transition-colors hover:bg-primary/10"
										>
											<IconTrash className="h-3 w-3" />
										</button>
									</span>
								))}
							</div>
						)}
						<div className="relative">
							<IconPencil className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-primary/35" />
							<input
								id="expression-variants"
								value={form.variantInput}
								onChange={(event) =>
									update("variantInput", event.target.value)
								}
								onKeyDown={handleVariantKeyDown}
								onBlur={addVariant}
								placeholder={t("expressionVariantPlaceholder")}
								className={cn(inputClassName(), "pl-11")}
							/>
						</div>
					</div>
				</Field>
			</Panel>

			{/*
			 * Audio capture is intentionally out of the contributor flow for now.
			 * The draft state and payload still carry the fields so existing
			 * entries round-trip without data loss. Uncomment when the client
			 * asks for audio contributions.
			 *
			<Panel>
				<SectionHeading
					icon={IconMicrophone}
					title={t("expressionAudioTitle")}
					hint={t("expressionAudioHint")}
					badge={t("optional")}
				/>
				<Field id="expression-audio-url" label={t("expressionAudioUrlLabel")} optional>
					<input ... />
				</Field>
				...
			</Panel>
			*/}
		</div>
	);
}
