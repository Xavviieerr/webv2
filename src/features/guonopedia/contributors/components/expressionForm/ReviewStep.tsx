"use client";

import type { ReactNode } from "react";
import { useTranslation } from "react-i18next";
import { IconAlertTriangle, IconInfoCircle, IconSend } from "@tabler/icons-react";
import { cn } from "@/lib/utils";
import {
	getExpressionExampleTypeLabelKey,
	getExpressionKindLabelKey,
	getExpressionLanguageLabelKey,
} from "@/features/guonopedia/expressions/constants";
import type { ExpressionDraftController } from "../../expressionForm/useExpressionDraft";
import type { ExpressionStep } from "../../expressionForm/types";

export function ReviewStep({
	draft,
	onEdit,
}: {
	draft: ExpressionDraftController;
	onEdit: (step: ExpressionStep) => void;
}) {
	const { t } = useTranslation("common");
	const { form, readinessIssues } = draft;
	const translations = form.translations.filter(
		(entry) => entry.language.trim() && entry.meaning.trim(),
	);
	const examples = form.examples.filter((entry) => entry.content.trim());
	const words = form.words.filter((entry) => entry.word.trim());

	return (
		<div className="flex flex-col gap-4">
			<div className="flex flex-col gap-1">
				<h3 className="text-base font-semibold text-[#0D4D4D]">
					{t("expressionReviewTitle")}
				</h3>
				<p className="text-sm text-[#0D4D4D]/70">
					{t("expressionReviewHint")}
				</p>
			</div>

			<ReviewSection
				title={t("expressionStepCore")}
				onEdit={() => onEdit(1)}
				editLabel={t("editLabel")}
			>
				<ReviewRow label={t("expressionTextLabel")} value={form.text} multiline />
				<ReviewRow
					label={t("expressionKindLabel")}
					value={t(getExpressionKindLabelKey(form.kind))}
				/>
				<ReviewRow
					label={t("expressionMeaningLabel")}
					value={form.meaning}
					multiline
				/>
				{form.kind === "riddle" && form.answer && (
					<ReviewRow
						label={t("expressionAnswerLabel")}
						value={form.answer}
					/>
				)}
				{form.region && (
					<ReviewRow label={t("regionLabel")} value={form.region} />
				)}
				{form.variants.length > 0 && (
					<ReviewRow
						label={t("expressionVariantsLabel")}
						value={form.variants.join(", ")}
					/>
				)}
			</ReviewSection>

			<ReviewSection
				title={t("expressionStepTranslations")}
				onEdit={() => onEdit(2)}
				editLabel={t("editLabel")}
			>
				<div className="flex flex-col gap-2">
					<h5 className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#0D4D4D]/50">
						{t("expressionTranslationsTitle")}
					</h5>
					{translations.length === 0 ? (
						<p className="text-sm text-[#0D4D4D]/60">
							{t("expressionNoTranslations")}
						</p>
					) : (
						<ul className="flex flex-col divide-y divide-[#0D4D4D]/10">
							{translations.map((entry, index) => (
								<li
									key={`${entry.language}-${index}`}
									className="flex flex-col gap-0.5 py-2 first:pt-0 last:pb-0"
								>
									<span className="text-[11px] font-semibold uppercase tracking-wide text-[#0D4D4D]/50">
										{t(
											getExpressionLanguageLabelKey(
												entry.language,
											),
										)}
									</span>
									<span className="break-words text-sm text-[#0D4D4D] [overflow-wrap:anywhere]">
										{entry.meaning}
									</span>
									{entry.literalTranslation && (
										<span className="text-xs text-[#0D4D4D]/60">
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

				<div className="border-t border-[#0D4D4D]/10" />

				<div className="flex flex-col gap-2">
					<h5 className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#0D4D4D]/50">
						{t("expressionExamplesTitle")}
					</h5>
					{examples.length === 0 ? (
						<p className="text-sm text-[#0D4D4D]/60">
							{t("expressionNoExamples")}
						</p>
					) : (
						<ul className="flex flex-col divide-y divide-[#0D4D4D]/10">
							{examples.map((entry, index) => (
								<li
									key={`${entry.type}-${index}`}
									className="flex flex-col gap-0.5 py-2 first:pt-0 last:pb-0"
								>
									<span className="text-[11px] font-semibold uppercase tracking-wide text-[#0D4D4D]/50">
										{t(
											getExpressionExampleTypeLabelKey(
												entry.type,
											),
										)}
									</span>
									<span className="break-words text-sm text-[#0D4D4D] [overflow-wrap:anywhere]">
										{entry.content}
									</span>
								</li>
							))}
						</ul>
					)}
				</div>
			</ReviewSection>

			<ReviewSection
				title={t("expressionStepWords")}
				onEdit={() => onEdit(3)}
				editLabel={t("editLabel")}
			>
				<div className="flex flex-col gap-2">
					<h5 className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#0D4D4D]/50">
						{t("expressionWordsTitle")}
					</h5>
					{words.length === 0 ? (
						<p className="text-sm text-[#0D4D4D]/60">
							{t("expressionNoWords")}
						</p>
					) : (
						<ol className="flex flex-wrap gap-2">
							{words.map((entry, index) => (
								<li
									key={`${entry.word}-${index}`}
									className="rounded-full border border-[#0D4D4D]/15 bg-white px-3 py-1 text-xs font-medium text-[#0D4D4D]"
								>
									{entry.word}
									{entry.pronunciation && (
										<span className="text-[#0D4D4D]/55">
											{" · "}
											{entry.pronunciation}
										</span>
									)}
								</li>
							))}
						</ol>
					)}
				</div>

				{(form.originFolktaleId || form.originNote) && (
					<>
						<div className="border-t border-[#0D4D4D]/10" />
						{form.originFolktaleId && (
							<ReviewRow
								label={t("expressionOriginFolktaleLabel")}
								value={t("expressionOriginFolktaleLinked")}
							/>
						)}
						{form.originNote && (
							<ReviewRow
								label={t("sourceNoteLabel")}
								value={form.originNote}
								multiline
							/>
						)}
					</>
				)}
			</ReviewSection>

			<section className="flex flex-col gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4">
				<div className="flex items-start gap-2">
					<IconAlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
					<div className="flex flex-col gap-1">
						<h4 className="text-sm font-semibold text-amber-900">
							{t("expressionReadinessTitle")}
						</h4>
						<p className="text-xs leading-relaxed text-amber-800">
							{t("expressionReadinessDescription")}
						</p>
					</div>
				</div>
				<ul className="flex flex-col gap-1.5 pl-6">
					{readinessIssues.map((issue) => (
						<li
							key={issue}
							className="list-disc text-xs leading-relaxed text-amber-800"
						>
							{t(issue)}
						</li>
					))}
				</ul>
				<button
					type="button"
					disabled
					title={t("expressionSubmitDisabledHint")}
					className="inline-flex w-fit cursor-not-allowed items-center gap-2 rounded-full bg-[#0D4D4D]/40 px-5 py-2.5 text-sm font-semibold text-white"
				>
					<IconSend className="h-4 w-4" />
					{t("submitForReview")}
				</button>
				<p className="flex items-start gap-1.5 text-xs leading-relaxed text-amber-800">
					<IconInfoCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
					{t("expressionSubmitDisabledHint")}
				</p>
			</section>
		</div>
	);
}

function ReviewSection({
	title,
	onEdit,
	editLabel,
	children,
}: {
	title: string;
	onEdit: () => void;
	editLabel: string;
	children: ReactNode;
}) {
	return (
		<section className="flex flex-col gap-3 rounded-xl border border-[#0D4D4D]/10 bg-[#D4E8EA] p-4">
			<div className="flex items-center justify-between gap-2">
				<h4 className="text-xs font-bold uppercase tracking-[0.16em] text-[#0D4D4D]/60">
					{title}
				</h4>
				<button
					type="button"
					onClick={onEdit}
					className="text-xs font-semibold text-[#0D4D4D] underline underline-offset-4"
				>
					{editLabel}
				</button>
			</div>
			<div className="flex flex-col gap-2">{children}</div>
		</section>
	);
}

function ReviewRow({
	label,
	value,
	multiline,
}: {
	label: string;
	value: string;
	multiline?: boolean;
}) {
	return (
		<div
			className={cn(
				"flex min-w-0 flex-col gap-0.5 border-b border-[#0D4D4D]/10 pb-2 last:border-b-0 last:pb-0 sm:flex-row sm:items-start sm:justify-between sm:gap-4",
				multiline && "sm:flex-col sm:items-stretch",
			)}
		>
			<span className="text-xs font-medium uppercase tracking-wide text-[#0D4D4D]/50">
				{label}
			</span>
			<span
				className={cn(
					"min-w-0 break-words text-sm text-[#0D4D4D] [overflow-wrap:anywhere]",
					multiline
						? "whitespace-pre-line leading-relaxed"
						: "sm:max-w-[70%] sm:text-right",
				)}
			>
				{value}
			</span>
		</div>
	);
}
