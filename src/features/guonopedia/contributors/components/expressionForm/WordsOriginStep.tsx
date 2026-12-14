"use client";

import { useMemo } from "react";
import { useTranslation } from "react-i18next";
import { IconPlus, IconTrash } from "@tabler/icons-react";
import { cn } from "@/lib/utils";
import { useGetPublishedFolktalesQuery } from "@/features/guonopedia/folktales/api/folktaleReaderEndpoints";
import type { ExpressionDraftController } from "../../expressionForm/useExpressionDraft";
import { ExpressionSelect, Field, inputClassName } from "./fields";
import { WordLinkPicker } from "./WordLinkPicker";

const NO_FOLKTALE = "none";

export function WordsOriginStep({
	draft,
}: {
	draft: ExpressionDraftController;
}) {
	const { t } = useTranslation("common");
	const {
		form,
		update,
		wordErrors,
		showError,
		markTouched,
		addWord,
		updateWord,
		removeWord,
	} = draft;
	const step = 3;

	const { data: folktales, isLoading: isLoadingFolktales, isError: folktalesError } =
		useGetPublishedFolktalesQuery({ limit: 50 });

	const folktaleOptions = useMemo(() => {
		const options = [
			{
				value: NO_FOLKTALE,
				label: t("expressionNoOriginFolktale"),
			},
		];
		(folktales?.items ?? []).forEach((folktale) => {
			options.push({
				value: folktale.id,
				label: folktale.title,
			});
		});
		// The origin list is not available to every role yet. Keep a linked
		// folktale selectable so an existing draft never looks unlinked.
		if (
			form.originFolktaleId &&
			!options.some((option) => option.value === form.originFolktaleId)
		) {
			options.push({
				value: form.originFolktaleId,
				label: t("expressionOriginFolktaleLinked"),
			});
		}
		return options;
	}, [folktales, form.originFolktaleId, t]);

	return (
		<div className="flex flex-col gap-7">
			<section className="flex flex-col gap-4">
				<div className="flex flex-col gap-1">
					<h3 className="text-base font-semibold text-[#0D4D4D]">
						{t("expressionWordsTitle")}
					</h3>
					<p className="text-sm text-[#0D4D4D]/70">
						{t("expressionWordsHint")}
					</p>
				</div>

				{form.words.length === 0 && (
					<p className="text-sm text-[#0D4D4D]/60">
						{t("expressionNoWords")}
					</p>
				)}

				{form.words.map((entry, index) => (
					<div
						key={index}
						className="flex flex-col gap-4 rounded-xl border border-[#0D4D4D]/10 bg-white p-4"
					>
						<div className="flex items-center justify-between gap-2">
							<span className="text-xs font-bold uppercase tracking-[0.14em] text-[#0D4D4D]/50">
								{t("expressionWordNumber", { number: index + 1 })}
							</span>
							<button
								type="button"
								onClick={() => removeWord(index)}
								className="inline-flex items-center gap-1 text-xs font-semibold text-red-600 hover:underline"
							>
								<IconTrash className="h-3.5 w-3.5" />
								{t("removeLabel")}
							</button>
						</div>

						<div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
							<Field
								id={`expression-word-${index}`}
								label={t("expressionWordLabel")}
								required
								error={
									showError(`word-${index}-word`, step) &&
									wordErrors[`word-${index}-word`]
										? t(wordErrors[`word-${index}-word`])
										: undefined
								}
							>
								<WordLinkPicker
									id={`expression-word-${index}`}
									value={entry.word}
									hasError={Boolean(
										wordErrors[`word-${index}-word`],
									)}
									onChange={(value) =>
										updateWord(index, {
											word: value,
											linkedWordId: "",
										})
									}
									onSelect={(word, wordId) =>
										updateWord(index, {
											word,
											linkedWordId: wordId ?? "",
										})
									}
									onBlur={() =>
										markTouched(`word-${index}-word`)
									}
								/>
								{entry.linkedWordId && (
									<p className="text-xs font-medium text-[#2E7D32]">
										{t("expressionWordLinked")}
									</p>
								)}
							</Field>

							<Field
								id={`expression-word-pronunciation-${index}`}
								label={t("pronunciation")}
								optional
							>
								<input
									id={`expression-word-pronunciation-${index}`}
									value={entry.pronunciation}
									onChange={(event) =>
										updateWord(index, {
											pronunciation: event.target.value,
										})
									}
									placeholder={t(
										"expressionWordPronunciationPlaceholder",
									)}
									className={inputClassName()}
								/>
							</Field>
						</div>

						{wordErrors[`word-${index}-linkedWordId`] && (
							<p className="text-xs font-medium text-red-600">
								{t(wordErrors[`word-${index}-linkedWordId`])}
							</p>
						)}
					</div>
				))}

				<button
					type="button"
					onClick={addWord}
					className="inline-flex w-fit items-center gap-2 rounded-full border border-[#0D4D4D]/20 bg-white px-4 py-2 text-xs font-semibold text-[#0D4D4D] transition-colors hover:border-[#0D4D4D]/40"
				>
					<IconPlus className="h-3.5 w-3.5" />
					{t("expressionAddWord")}
				</button>
			</section>

			<div className="border-t border-[#0D4D4D]/10" />

			<section className="flex flex-col gap-4">
				<div className="flex flex-col gap-1">
					<h3 className="text-base font-semibold text-[#0D4D4D]">
						{t("expressionOriginTitle")}
					</h3>
					<p className="text-sm text-[#0D4D4D]/70">
						{t("expressionOriginHint")}
					</p>
				</div>

				<Field
					id="expression-origin-folktale"
					label={t("expressionOriginFolktaleLabel")}
					optional
					hint={
						isLoadingFolktales
							? t("loading")
							: folktalesError
								? t("expressionOriginUnavailable")
								: t("expressionOriginFolktaleHint")
					}
				>
					<ExpressionSelect
						id="expression-origin-folktale"
						value={form.originFolktaleId || NO_FOLKTALE}
						placeholder={t("expressionNoOriginFolktale")}
						options={folktaleOptions}
						onChange={(value) =>
							update(
								"originFolktaleId",
								value === NO_FOLKTALE ? "" : value,
							)
						}
					/>
				</Field>

				<Field
					id="expression-origin-note"
					label={t("sourceNoteLabel")}
					optional
				>
					<textarea
						id="expression-origin-note"
						rows={3}
						value={form.originNote}
						onChange={(event) =>
							update("originNote", event.target.value)
						}
						placeholder={t("expressionOriginNotePlaceholder")}
						className={cn(inputClassName(), "resize-y")}
					/>
				</Field>
			</section>

			<p className="text-xs text-[#0D4D4D]/60">
				{t("expressionOptionalStepHint")}
			</p>
		</div>
	);
}
