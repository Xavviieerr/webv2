"use client";

import { useTranslation } from "react-i18next";
import type { WordDraft } from "../../../expressionForm/types";
import {
	OriginFolktaleRow,
	ReviewRow,
	ReviewSection,
	ReviewSubheading,
} from "./ReviewPrimitives";

export function ReviewWordsSection({
	words,
	originFolktaleId,
	originNote,
	onEdit,
	editLabel,
}: {
	words: WordDraft[];
	originFolktaleId: string;
	originNote: string;
	onEdit: () => void;
	editLabel: string;
}) {
	const { t } = useTranslation("common");

	return (
		<ReviewSection
			title={t("expressionStepWords")}
			onEdit={onEdit}
			editLabel={editLabel}
		>
			<div className="flex flex-col gap-2">
				<ReviewSubheading>
					{t("expressionWordsTitle")}
				</ReviewSubheading>
				{words.length === 0 ? (
					<p className="text-sm text-primary/60">
						{t("expressionNoWords")}
					</p>
				) : (
					<ol className="flex flex-wrap gap-2">
						{words.map((entry, index) => (
							<li
								key={`${entry.word}-${index}`}
								className="rounded-full border border-primary/15 bg-primary/5 px-3 py-1 text-xs font-medium text-primary"
							>
								{entry.word}
								{entry.pronunciation && (
									<span className="text-primary/55">
										{" · "}
										{entry.pronunciation}
									</span>
								)}
							</li>
						))}
					</ol>
				)}
			</div>

			{(originFolktaleId || originNote) && (
				<>
					<div className="border-t border-primary/10" />
					{originFolktaleId && (
						<OriginFolktaleRow folktaleId={originFolktaleId} />
					)}
					{originNote && (
						<ReviewRow
							label={t("sourceNoteLabel")}
							value={originNote}
							multiline
						/>
					)}
				</>
			)}
		</ReviewSection>
	);
}
