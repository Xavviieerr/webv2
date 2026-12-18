"use client";

import { useTranslation } from "react-i18next";
import type { ExpressionDraftController } from "../../../expressionForm/useExpressionDraft";
import type { ExpressionStep } from "../../../expressionForm/types";
import { ReviewContentSection } from "./ReviewContentSection";
import { ReviewCoreSection } from "./ReviewCoreSection";
import { ReviewReadiness } from "./ReviewReadiness";
import { ReviewRelationsSection } from "./ReviewRelationsSection";
import { ReviewWordsSection } from "./ReviewWordsSection";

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
	const editLabel = t("editLabel");

	return (
		<div className="flex flex-col gap-4">
			<div className="flex flex-col gap-1">
				<h3 className="text-base font-semibold text-primary">
					{t("expressionReviewTitle")}
				</h3>
				<p className="text-sm text-primary/70">
					{t("expressionReviewHint")}
				</p>
			</div>

			<ReviewCoreSection
				text={form.text}
				kind={form.kind}
				meaning={form.meaning}
				answer={form.answer}
				region={form.region}
				variants={form.variants}
				onEdit={() => onEdit(1)}
				editLabel={editLabel}
			/>

			<ReviewContentSection
				translations={translations}
				examples={examples}
				onEdit={() => onEdit(2)}
				editLabel={editLabel}
			/>

			<ReviewWordsSection
				words={words}
				originFolktaleId={form.originFolktaleId}
				originNote={form.originNote}
				onEdit={() => onEdit(3)}
				editLabel={editLabel}
			/>

			<ReviewRelationsSection
				relations={form.relations}
				onEdit={() => onEdit(3)}
				editLabel={editLabel}
			/>

			<ReviewReadiness issues={readinessIssues} />
		</div>
	);
}
