"use client";

import Link from "next/link";
import { useTranslation } from "react-i18next";
import { IconEye, IconEyeOff } from "@tabler/icons-react";
import { ROUTE_EXPRESSIONS, getExpressionExampleTypeLabelKey } from "../constants";
import {
	getExpressionExampleContent,
	getExpressionWordGloss,
} from "../utils";
import type { ResolvedExpressionDetail } from "../types";
import { ExpressionDetailSection } from "./expression-detail-parts";

export function ExpressionAnswerSection({
	answer,
	showAnswer,
	onToggle,
}: {
	answer: string;
	showAnswer: boolean;
	onToggle: () => void;
}) {
	const { t } = useTranslation("common");

	return (
		<ExpressionDetailSection title={t("expressionAnswerLabel")}>
			<div className="flex items-center justify-end">
				<button
					type="button"
					onClick={onToggle}
					className="inline-flex items-center gap-1.5 rounded-full border border-primary/20 px-3 py-1.5 text-xs font-semibold text-primary transition-colors hover:bg-[#F2FEFF]"
				>
					{showAnswer ? (
						<>
							<IconEyeOff className="h-3.5 w-3.5" />
							{t("expressionHideAnswer")}
						</>
					) : (
						<>
							<IconEye className="h-3.5 w-3.5" />
							{t("expressionRevealAnswer")}
						</>
					)}
				</button>
			</div>
			<p className="break-words text-base font-medium text-primary [overflow-wrap:anywhere]">
				{showAnswer ? answer : "••••••"}
			</p>
		</ExpressionDetailSection>
	);
}

export function ExpressionVariantsSection({
	variants,
}: {
	variants: string[];
}) {
	const { t } = useTranslation("common");

	return (
		<ExpressionDetailSection title={t("expressionVariantsLabel")}>
			<ul className="flex flex-wrap gap-2">
				{variants.map((variant) => (
					<li
						key={variant}
						className="rounded-full border border-dashed border-primary/25 bg-secondary-foreground/10 px-3 py-1 text-sm text-primary"
					>
						{variant}
					</li>
				))}
			</ul>
		</ExpressionDetailSection>
	);
}

export function ExpressionReaderWordsSection({
	words,
	activeLanguage,
}: {
	words: NonNullable<ResolvedExpressionDetail["words"]>;
	activeLanguage: string;
}) {
	const { t } = useTranslation("common");

	return (
		<ExpressionDetailSection title={t("expressionWordsTitle")}>
			{words.length === 0 ? (
				<p className="text-sm text-primary/60">
					{t("expressionNoWords")}
				</p>
			) : (
				<ol className="flex flex-wrap gap-2">
					{words.map((word, index) => {
						const gloss = getExpressionWordGloss(
							word,
							activeLanguage,
						);
						return (
							<li
								key={word.id ?? index}
								className="flex flex-col rounded-xl border border-dashed border-primary/20 bg-secondary-foreground/10 px-3 py-1.5"
							>
								<span className="text-sm font-medium text-primary">
									{word.linkedWordId ? (
										<Link
											href={`/dashboard/dictionary/word-details?word=${encodeURIComponent(word.word)}`}
											className="underline underline-offset-4"
										>
											{word.word}
										</Link>
									) : (
										word.word
									)}
									{word.pronunciation && (
										<span className="text-primary/55">
											{" · "}
											{word.pronunciation}
										</span>
									)}
								</span>
								{gloss && (
									<span className="text-xs text-primary/60">
										{gloss}
									</span>
								)}
							</li>
						);
					})}
				</ol>
			)}
		</ExpressionDetailSection>
	);
}

export function ExpressionReaderExamplesSection({
	examples,
	activeLanguage,
}: {
	examples: NonNullable<ResolvedExpressionDetail["examples"]>;
	activeLanguage: string;
}) {
	const { t } = useTranslation("common");

	return (
		<ExpressionDetailSection title={t("expressionExamplesTitle")}>
			{examples.length === 0 ? (
				<p className="text-sm text-primary/60">
					{t("expressionNoExamples")}
				</p>
			) : (
				<ul className="flex flex-col divide-y divide-primary/10">
					{examples.map((example, index) => (
						<li
							key={example.id ?? index}
							className="flex flex-col gap-1 py-3 first:pt-0 last:pb-0"
						>
							<span className="text-[11px] font-bold uppercase tracking-wide text-primary/50">
								{t(
									getExpressionExampleTypeLabelKey(
										example.type,
									),
								)}
							</span>
							<p className="break-words text-sm leading-relaxed text-primary [overflow-wrap:anywhere]">
								{getExpressionExampleContent(
									example,
									activeLanguage,
								)}
							</p>
						</li>
					))}
				</ul>
			)}
		</ExpressionDetailSection>
	);
}

export function ExpressionReaderRelationsSection({
	related,
	opposite,
}: {
	related: NonNullable<ResolvedExpressionDetail["related"]>;
	opposite: NonNullable<ResolvedExpressionDetail["opposite"]>;
}) {
	const { t } = useTranslation("common");

	return (
		<ExpressionDetailSection title={t("expressionRelationsTitle")}>
			<div className="flex flex-col gap-4">
				{related.length > 0 && (
					<ReaderRelationGroup
						label={t("expressionRelatedTitle")}
						items={related}
					/>
				)}
				{opposite.length > 0 && (
					<ReaderRelationGroup
						label={t("expressionOppositesTitle")}
						items={opposite}
					/>
				)}
			</div>
		</ExpressionDetailSection>
	);
}

function ReaderRelationGroup({
	label,
	items,
}: {
	label: string;
	items: NonNullable<ResolvedExpressionDetail["related"]>;
}) {
	return (
		<div className="flex flex-col gap-2">
			<h3 className="text-xs font-semibold uppercase tracking-wide text-primary/50">
				{label}
			</h3>
			<ul className="flex flex-col divide-y divide-primary/10">
				{items.map((item) => (
					<li key={`${item.relationType ?? "related"}-${item.id}`}>
						<Link
							href={`${ROUTE_EXPRESSIONS}/${item.id}`}
							className="flex flex-col gap-0.5 py-2 first:pt-0 last:pb-0 hover:underline"
						>
							<span className="break-words text-sm font-medium text-primary [overflow-wrap:anywhere]">
								{item.text}
							</span>
							{item.note && (
								<span className="text-xs text-primary/55">
									{item.note}
								</span>
							)}
						</Link>
					</li>
				))}
			</ul>
		</div>
	);
}
