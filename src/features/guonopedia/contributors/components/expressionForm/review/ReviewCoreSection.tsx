"use client";

import { useTranslation } from "react-i18next";
import { getExpressionKindLabelKey } from "@/features/guonopedia/expressions/constants";
import { ReviewRow, ReviewSection } from "./ReviewPrimitives";

export function ReviewCoreSection({
	text,
	kind,
	meaning,
	answer,
	region,
	variants,
	onEdit,
	editLabel,
}: {
	text: string;
	kind: string;
	meaning: string;
	answer: string;
	region: string;
	variants: string[];
	onEdit: () => void;
	editLabel: string;
}) {
	const { t } = useTranslation("common");

	return (
		<ReviewSection
			title={t("expressionStepCore")}
			onEdit={onEdit}
			editLabel={editLabel}
		>
			<ReviewRow label={t("expressionTextLabel")} value={text} multiline />
			<ReviewRow
				label={t("expressionKindLabel")}
				value={t(getExpressionKindLabelKey(kind))}
			/>
			<ReviewRow
				label={t("expressionMeaningLabel")}
				value={meaning}
				multiline
			/>
			{kind === "riddle" && answer && (
				<ReviewRow label={t("expressionAnswerLabel")} value={answer} />
			)}
			{region && <ReviewRow label={t("regionLabel")} value={region} />}
			{variants.length > 0 && (
				<ReviewRow
					label={t("expressionVariantsLabel")}
					value={variants.join(", ")}
				/>
			)}
		</ReviewSection>
	);
}
