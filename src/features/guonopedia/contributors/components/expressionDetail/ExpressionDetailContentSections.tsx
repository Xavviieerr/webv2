"use client";

import Link from "next/link";
import { useTranslation } from "react-i18next";
import {
	IconEye,
	IconEyeOff,
} from "@tabler/icons-react";
import {
	ROUTE_EXPRESSIONS,
	getExpressionExampleTypeLabelKey,
	getExpressionLanguageLabelKey,
	getExpressionRelationTypeLabelKey,
} from "@/features/guonopedia/expressions/constants";
import { ExpressionRelationTarget } from "@/features/guonopedia/expressions/components/expression-relation-target";
import { ExpressionDetailSection } from "@/features/guonopedia/expressions/components/expression-detail-parts";
import type { ExpressionDetail } from "@/features/guonopedia/expressions/types";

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
			<div className="flex items-center justify-between gap-3">
				<span />
				<button
					type="button"
					onClick={onToggle}
					className="inline-flex items-center gap-1.5 rounded-full border border-[#0D4D4D]/20 px-3 py-1.5 text-xs font-semibold text-primary transition-colors hover:bg-[#F2FEFF]"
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

export function ExpressionTranslationsSection({
	translations,
}: {
	translations: NonNullable<ExpressionDetail["translations"]>;
}) {
	const { t } = useTranslation("common");

	return (
		<ExpressionDetailSection title={t("expressionTranslationsTitle")}>
			{translations.length === 0 ? (
				<p className="text-sm text-primary/60">
					{t("expressionNoTranslations")}
				</p>
			) : (
				<ul className="flex flex-col divide-y divide-primary/10">
					{translations.map((translation, index) => (
						<li
							key={translation.id ?? index}
							className="flex flex-col gap-1 py-3 first:pt-0 last:pb-0"
						>
							<div className="flex flex-wrap items-center gap-2">
								<span className="text-[11px] font-bold uppercase tracking-wide text-primary/50">
									{t(
										getExpressionLanguageLabelKey(
											translation.language,
										),
									)}
								</span>
								{translation.literalTranslation && (
									<span className="text-xs text-primary/55">
										{t("expressionLiteralShort", {
											value: translation.literalTranslation,
										})}
									</span>
								)}
							</div>
							<p className="break-words text-sm leading-relaxed text-primary [overflow-wrap:anywhere]">
								{translation.meaning}
							</p>
							{translation.answer && (
								<p className="text-xs text-primary/60">
									{t("expressionTranslationAnswerShort", {
										value: translation.answer,
									})}
								</p>
							)}
						</li>
					))}
				</ul>
			)}
		</ExpressionDetailSection>
	);
}

export function ExpressionExamplesSection({
	examples,
}: {
	examples: NonNullable<ExpressionDetail["examples"]>;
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
								{example.content}
							</p>
						</li>
					))}
				</ul>
			)}
		</ExpressionDetailSection>
	);
}

export function ExpressionWordsSection({
	words,
}: {
	words: NonNullable<ExpressionDetail["words"]>;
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
					{words.map((word, index) => (
						<li
							key={word.id ?? index}
							className="rounded-full border border-dashed border-primary/25 bg-secondary-foreground/10 px-3 py-1 text-sm text-primary"
						>
							{word.linkedWordId ? (
								<Link
									href={`/dashboard/dictionary/word-details?word=${encodeURIComponent(word.word)}`}
									className="font-medium underline underline-offset-4"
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
						</li>
					))}
				</ol>
			)}
		</ExpressionDetailSection>
	);
}

export function ExpressionOwnerRelationsSection({
	relations,
}: {
	relations: NonNullable<ExpressionDetail["relations"]>;
}) {
	const { t } = useTranslation("common");

	return (
		<ExpressionDetailSection title={t("expressionRelationsTitle")}>
			<ul className="flex flex-col divide-y divide-primary/10">
				{relations.map((relation, index) => (
					<li
						key={relation.id ?? index}
						className="flex flex-wrap items-center gap-2 py-3 first:pt-0 last:pb-0"
					>
						<span className="rounded-full bg-secondary-foreground/10 px-2.5 py-0.5 text-[11px] font-semibold text-primary">
							{t(
								getExpressionRelationTypeLabelKey(
									relation.relationType,
								),
							)}
						</span>
						<Link
							href={`${ROUTE_EXPRESSIONS}/${relation.relatedExpressionId}`}
							className="break-words text-sm font-medium text-primary underline-offset-4 hover:underline [overflow-wrap:anywhere]"
						>
							<ExpressionRelationTarget
								expressionId={relation.relatedExpressionId}
								text={relation.relatedExpression?.text}
							/>
						</Link>
					</li>
				))}
			</ul>
			<p className="text-xs text-primary/55">
				{t("expressionRelationsReadOnly")}
			</p>
		</ExpressionDetailSection>
	);
}
