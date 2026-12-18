"use client";

import { useTranslation } from "react-i18next";
import { getExpressionRelationTypeLabelKey } from "@/features/guonopedia/expressions/constants";
import { ExpressionRelationTarget } from "@/features/guonopedia/expressions/components/expression-relation-target";
import type { RelationDraft } from "../../../expressionForm/types";
import { ReviewSection } from "./ReviewPrimitives";

export function ReviewRelationsSection({
	relations,
	onEdit,
	editLabel,
}: {
	relations: RelationDraft[];
	onEdit: () => void;
	editLabel: string;
}) {
	const { t } = useTranslation("common");

	return (
		<ReviewSection
			title={t("expressionRelationsTitle")}
			onEdit={onEdit}
			editLabel={editLabel}
		>
			{relations.length === 0 ? (
				<p className="text-sm text-primary/60">
					{t("expressionNoRelations")}
				</p>
			) : (
				<ul className="flex flex-col divide-y divide-primary/10">
					{relations.map((relation, index) => (
						<li
							key={`${relation.relatedExpressionId}-${index}`}
							className="flex flex-col gap-0.5 py-2 first:pt-0 last:pb-0"
						>
							<span className="text-[11px] font-semibold uppercase tracking-wide text-primary/50">
								{t(
									getExpressionRelationTypeLabelKey(
										relation.relationType,
									),
								)}
							</span>
							<ExpressionRelationTarget
								expressionId={relation.relatedExpressionId}
								text={relation.relatedText}
								className="break-words text-sm text-primary [overflow-wrap:anywhere]"
							/>
							{relation.note && (
								<span className="text-xs text-primary/60">
									{relation.note}
								</span>
							)}
						</li>
					))}
				</ul>
			)}
		</ReviewSection>
	);
}
