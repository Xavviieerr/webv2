"use client";

import { useState } from "react";
import Link from "next/link";
import { useTranslation } from "react-i18next";
import { IconArrowLeft } from "@tabler/icons-react";
import { ROUTE_EXPRESSIONS } from "../constants";
import {
	getAvailableExpressionLanguages,
	getExpressionReaderLiteral,
	getExpressionReaderMeaning,
} from "../utils";
import type { ResolvedExpressionDetail } from "../types";
import { ExpressionDetailHeader } from "./expression-detail-header";
import {
	ExpressionAnswerSection,
	ExpressionReaderExamplesSection,
	ExpressionReaderRelationsSection,
	ExpressionReaderWordsSection,
	ExpressionVariantsSection,
} from "./expression-detail-sections";
import { ExpressionDetailSidebar } from "./expression-detail-sidebar";

export function ExpressionDetailView({
	expression,
	activeLanguage,
	onLanguageChange,
	isSwitching,
}: {
	expression: ResolvedExpressionDetail;
	activeLanguage: string;
	onLanguageChange: (language: string) => void;
	isSwitching?: boolean;
}) {
	const { t } = useTranslation("common");
	const [showAnswer, setShowAnswer] = useState(false);

	const languages = getAvailableExpressionLanguages(expression);
	const meaning = getExpressionReaderMeaning(expression, activeLanguage);
	const literal = getExpressionReaderLiteral(expression, activeLanguage);
	const words = expression.words ?? [];
	const examples = expression.examples ?? [];
	const related = expression.related ?? [];
	const opposite = expression.opposite ?? [];

	return (
		<div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-0 py-2 sm:px-2 lg:px-4">
			<Link
				href={ROUTE_EXPRESSIONS}
				className="inline-flex w-fit items-center gap-2 text-sm font-medium text-primary hover:underline"
			>
				<IconArrowLeft className="h-4 w-4" />
				{t("expressionBackToExpressions")}
			</Link>

			<ExpressionDetailHeader
				expression={expression}
				meaning={meaning}
				literal={literal}
				languages={languages}
				activeLanguage={activeLanguage}
				onLanguageChange={onLanguageChange}
				isSwitching={isSwitching}
			/>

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

					<ExpressionReaderWordsSection
						words={words}
						activeLanguage={activeLanguage}
					/>

					<ExpressionReaderExamplesSection
						examples={examples}
						activeLanguage={activeLanguage}
					/>

					{(related.length > 0 || opposite.length > 0) && (
						<ExpressionReaderRelationsSection
							related={related}
							opposite={opposite}
						/>
					)}
				</div>

				<ExpressionDetailSidebar expression={expression} />
			</div>
		</div>
	);
}
