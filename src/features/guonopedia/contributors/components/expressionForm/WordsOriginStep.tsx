"use client";

import { useMemo } from "react";
import { useTranslation } from "react-i18next";
import {
	IconArrowRight,
	IconVocabulary,
} from "@tabler/icons-react";
import {
	EXPRESSION_CREATION_LANGUAGE_OPTIONS,
} from "@/features/guonopedia/expressions/constants";
import type { ExpressionDraftController } from "../../expressionForm/useExpressionDraft";
import type { ExpressionStep } from "../../expressionForm/types";
import { OriginFolktalePanel } from "./OriginFolktalePanel";
import { Panel, SectionHeading, AddButton } from "./ui";
import { RelationPicker } from "./RelationPicker";
import { ThemePicker } from "./ThemePicker";
import { WordCard } from "./WordCard";

const WORDS_STEP: ExpressionStep = 3;

/**
 * Compose the optional step: themes, relations, words and origin metadata.
 * Each block owns its own data access and validation lookups.
 */
export function WordsOriginStep({
	draft,
	expressionId,
}: {
	draft: ExpressionDraftController;
	expressionId?: string;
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
		addWordTranslation,
		updateWordTranslation,
		removeWordTranslation,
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
				<ThemePicker draft={draft} />
			</Panel>

			<Panel>
				<RelationPicker draft={draft} expressionId={expressionId} />
			</Panel>

			<Panel>
				<SectionHeading
					icon={IconVocabulary}
					title={t("expressionWordsTitle")}
					hint={t("expressionWordsHint")}
					badge={t("optional")}
				/>

				<p className="flex items-start gap-2 rounded-2xl border border-dashed border-primary/20 bg-secondary-foreground/5 px-4 py-3 text-xs leading-relaxed text-primary/65">
					<IconArrowRight className="mt-0.5 h-3.5 w-3.5 shrink-0" />
					{t("expressionWordsWorkflowHint")}
				</p>

				{form.words.length === 0 && (
					<p className="rounded-2xl border border-dashed border-primary/20 bg-secondary-foreground/5 px-4 py-5 text-sm text-primary/55">
						{t("expressionNoWords")}
					</p>
				)}

				<div className="flex flex-col gap-5">
					{form.words.map((entry, index) => (
						<WordCard
							key={index}
							index={index}
							entry={entry}
							step={WORDS_STEP}
							languageOptions={languageOptions}
							wordErrors={wordErrors}
							showError={showError}
							markTouched={markTouched}
							onUpdate={(patch) => updateWord(index, patch)}
							onRemove={() => removeWord(index)}
							onUpdateTranslation={(translationIndex, patch) =>
								updateWordTranslation(
									index,
									translationIndex,
									patch,
								)
							}
							onRemoveTranslation={(translationIndex) =>
								removeWordTranslation(index, translationIndex)
							}
							onAddTranslation={() => addWordTranslation(index)}
						/>
					))}
				</div>

				<AddButton label={t("expressionAddWord")} onClick={addWord} />
			</Panel>

			<OriginFolktalePanel
				originFolktaleId={form.originFolktaleId}
				originNote={form.originNote}
				onOriginFolktaleChange={(folktaleId) =>
					update("originFolktaleId", folktaleId)
				}
				onOriginNoteChange={(note) => update("originNote", note)}
			/>

			<p className="text-xs text-primary/50">
				{t("expressionOptionalStepHint")}
			</p>
		</div>
	);
}
