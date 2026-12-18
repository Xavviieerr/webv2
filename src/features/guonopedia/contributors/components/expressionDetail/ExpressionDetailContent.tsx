"use client";

import { useState } from "react";
import { useTranslation } from "react-i18next";
import { IconAlertTriangle } from "@tabler/icons-react";
import type { ExpressionDetail } from "@/features/guonopedia/expressions/types";
import { ExpressionOwnerActions } from "../ExpressionOwnerActions";
import { ExpressionDetailHeader } from "./ExpressionDetailHeader";
import { ExpressionDetailSidebar } from "./ExpressionDetailSidebar";
import {
	ExpressionAnswerSection,
	ExpressionExamplesSection,
	ExpressionOwnerRelationsSection,
	ExpressionTranslationsSection,
	ExpressionVariantsSection,
	ExpressionWordsSection,
} from "./ExpressionDetailContentSections";

/** Owner-facing expression detail: header, rejection banner and content columns. */
export function ExpressionDetailContent({
	expression,
}: {
	expression: ExpressionDetail;
}) {
	const { t } = useTranslation("common");
	const [showAnswer, setShowAnswer] = useState(false);
	const isRejected = expression.status === "rejected";
	const translations = expression.translations ?? [];
	const examples = expression.examples ?? [];
	const words = expression.words ?? [];
	const relations = expression.relations ?? [];

	return (
		<>
			<ExpressionDetailHeader expression={expression} />

			<ExpressionOwnerActions expression={expression} />

			{isRejected && expression.rejectionReason && (
				<section className="flex items-start gap-3 rounded-2xl border border-red-200 bg-red-50 p-5 text-sm text-red-800">
					<IconAlertTriangle className="mt-0.5 h-5 w-5 shrink-0" />
					<div className="flex flex-col gap-1">
						<h2 className="font-semibold">{t("reviewerNote")}</h2>
						<p className="break-words leading-relaxed [overflow-wrap:anywhere]">
							{expression.rejectionReason}
						</p>
					</div>
				</section>
			)}

			<div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
				<div className="flex flex-col gap-6">
					{expression.kind === "riddle" && expression.answer && (
						<ExpressionAnswerSection
							answer={expression.answer}
							showAnswer={showAnswer}
							onToggle={() =>
								setShowAnswer((current) => !current)
							}
						/>
					)}

					{expression.variants && expression.variants.length > 0 && (
						<ExpressionVariantsSection
							variants={expression.variants}
						/>
					)}

					<ExpressionTranslationsSection
						translations={translations}
					/>
					<ExpressionExamplesSection examples={examples} />
					<ExpressionWordsSection words={words} />
					{relations.length > 0 && (
						<ExpressionOwnerRelationsSection
							relations={relations}
						/>
					)}
				</div>

				<ExpressionDetailSidebar expression={expression} />
			</div>
		</>
	);
}
