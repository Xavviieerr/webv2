"use client";

import { useState } from "react";
import Link from "next/link";
import { useTranslation } from "react-i18next";
import {
	IconAlertTriangle,
	IconArrowLeft,
	IconEye,
	IconEyeOff,
	IconLink,
	IconLoader2,
	IconMessage,
	IconVolume,
} from "@tabler/icons-react";
import {
	EXPRESSION_CONTRIBUTE_PATH,
	getExpressionExampleTypeLabelKey,
	getExpressionKindLabelKey,
	getExpressionLanguageLabelKey,
} from "@/features/guonopedia/expressions/constants";
import { formatExpressionDate } from "@/features/guonopedia/expressions/utils";
import type { ExpressionDetail as ExpressionDetailModel } from "@/features/guonopedia/expressions/types";
import { useGetMyExpressionQuery } from "../api/expressionEndpoints";
import { ExpressionAccessGate } from "./ExpressionAccessGate";
import { ExpressionOwnerActions } from "./ExpressionOwnerActions";
import { ExpressionStatusBadge } from "./ExpressionStatusBadge";

const LIST_HREF = EXPRESSION_CONTRIBUTE_PATH;

export function ExpressionDetailView({
	expressionId,
}: {
	expressionId: string;
}) {
	const { t } = useTranslation("common");
	const { data, isLoading, isError, error, refetch } =
		useGetMyExpressionQuery(expressionId);

	const errorStatus =
		typeof error === "object" && error && "status" in error
			? (error as { status?: number }).status
			: undefined;
	const isNotFound = isError && errorStatus === 404;

	return (
		<ExpressionAccessGate>
			<main className="mx-auto flex w-full max-w-6xl flex-col gap-7 px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
				<Link
					href={LIST_HREF}
					className="inline-flex w-fit items-center gap-2 text-sm font-medium text-[#0D4D4D] hover:underline"
				>
					<IconArrowLeft className="h-4 w-4" />
					{t("backToMyExpressions")}
				</Link>

				{isLoading && (
					<div className="flex items-center gap-2 py-16 text-sm text-gray-500">
						<IconLoader2 className="h-5 w-5 animate-spin" />
						{t("loading")}
					</div>
				)}

				{!isLoading && isError && !isNotFound && (
					<div className="flex flex-col items-start gap-3 rounded-2xl border border-red-200 bg-red-50 p-5 text-sm text-red-700">
						<p>{t("loadExpressionsFailed")}</p>
						<button
							type="button"
							onClick={() => refetch()}
							className="rounded-lg bg-[#0D4D4D] px-4 py-2 text-xs font-semibold text-white"
						>
							{t("tryAgain")}
						</button>
					</div>
				)}

				{!isLoading && (isNotFound || (!isError && !data)) && (
					<section className="flex flex-col items-start gap-4 rounded-2xl border border-[#0D4D4D]/10 bg-[#D4E8EA] p-6 sm:p-8">
						<span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white text-[#0D4D4D]">
							<IconMessage className="h-5 w-5" />
						</span>
						<div className="flex flex-col gap-1.5">
							<h1 className="text-xl font-semibold text-[#0D4D4D]">
								{t("expressionNotFoundTitle")}
							</h1>
							<p className="max-w-xl text-sm leading-relaxed text-gray-600">
								{t("expressionNotFoundDescription")}
							</p>
						</div>
						<Link
							href={LIST_HREF}
							className="inline-flex items-center gap-2 rounded-full bg-[#0D4D4D] px-5 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90"
						>
							{t("backToMyExpressions")}
						</Link>
					</section>
				)}

				{!isLoading && !isError && data && (
					<ExpressionDetailContent expression={data} />
				)}
			</main>
		</ExpressionAccessGate>
	);
}

function ExpressionDetailContent({
	expression,
}: {
	expression: ExpressionDetailModel;
}) {
	const { t } = useTranslation("common");
	const [showAnswer, setShowAnswer] = useState(false);
	const isRejected = expression.status === "rejected";
	const translations = expression.translations ?? [];
	const examples = expression.examples ?? [];
	const words = expression.words ?? [];
	const themes = expression.themes ?? [];
	const relations = expression.relations ?? [];

	return (
		<>
			<header className="relative overflow-hidden rounded-3xl bg-[#D4E8EA] p-6 sm:p-8">
				<div className="relative z-10 flex flex-col gap-4">
					<div className="flex flex-wrap items-center gap-2">
						<span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#1565C0] text-white">
							<IconMessage className="h-5 w-5" />
						</span>
						<span className="rounded-full border border-[#0D4D4D]/15 bg-white/70 px-2.5 py-0.5 text-[11px] font-semibold text-[#0D4D4D]">
							{t(getExpressionKindLabelKey(expression.kind))}
						</span>
						<ExpressionStatusBadge status={expression.status} />
					</div>

					<h1 className="break-words text-2xl font-semibold leading-snug text-[#0D4D4D] sm:text-3xl [overflow-wrap:anywhere]">
						{expression.text}
					</h1>

					{expression.meaning && (
						<p className="max-w-3xl whitespace-pre-line break-words text-sm leading-relaxed text-gray-700 sm:text-base [overflow-wrap:anywhere]">
							{expression.meaning}
						</p>
					)}

					{expression.audioUrl && (
						<div className="flex items-center gap-2">
							<IconVolume className="h-4 w-4 text-[#0D4D4D]/60" />
							<audio
								controls
								src={expression.audioUrl}
								className="h-9 max-w-full"
							>
								{t("expressionAudioUnsupported")}
							</audio>
						</div>
					)}
				</div>
				<div
					aria-hidden
					className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-white/40"
				/>
			</header>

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
						<section className="flex flex-col gap-3 rounded-2xl border border-[#0D4D4D]/10 bg-white p-5 sm:p-7">
							<div className="flex items-center justify-between gap-3">
								<h2 className="text-sm font-bold uppercase tracking-[0.18em] text-[#0D4D4D]/60">
									{t("expressionAnswerLabel")}
								</h2>
								<button
									type="button"
									onClick={() => setShowAnswer((current) => !current)}
									className="inline-flex items-center gap-1.5 rounded-full border border-[#0D4D4D]/20 px-3 py-1.5 text-xs font-semibold text-[#0D4D4D] transition-colors hover:bg-[#F2FEFF]"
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
							<p className="break-words text-base font-medium text-[#0D4D4D] [overflow-wrap:anywhere]">
								{showAnswer ? expression.answer : "••••••"}
							</p>
						</section>
					)}

					{expression.variants && expression.variants.length > 0 && (
						<section className="flex flex-col gap-3 rounded-2xl border border-[#0D4D4D]/10 bg-white p-5 sm:p-7">
							<h2 className="text-sm font-bold uppercase tracking-[0.18em] text-[#0D4D4D]/60">
								{t("expressionVariantsLabel")}
							</h2>
							<ul className="flex flex-wrap gap-2">
								{expression.variants.map((variant) => (
									<li
										key={variant}
										className="rounded-full border border-[#0D4D4D]/15 bg-[#F2FEFF] px-3 py-1 text-sm text-[#0D4D4D]"
									>
										{variant}
									</li>
								))}
							</ul>
						</section>
					)}

					<DetailSection title={t("expressionTranslationsTitle")}>
						{translations.length === 0 ? (
							<p className="text-sm text-[#0D4D4D]/60">
								{t("expressionNoTranslations")}
							</p>
						) : (
							<ul className="flex flex-col divide-y divide-[#0D4D4D]/10">
								{translations.map((translation, index) => (
									<li
										key={translation.id ?? index}
										className="flex flex-col gap-1 py-3 first:pt-0 last:pb-0"
									>
										<div className="flex flex-wrap items-center gap-2">
											<span className="text-[11px] font-bold uppercase tracking-wide text-[#0D4D4D]/50">
												{t(
													getExpressionLanguageLabelKey(
														translation.language,
													),
												)}
											</span>
											{translation.literalTranslation && (
												<span className="text-xs text-[#0D4D4D]/55">
													{t("expressionLiteralShort", {
														value: translation.literalTranslation,
													})}
												</span>
											)}
										</div>
										<p className="break-words text-sm leading-relaxed text-[#0D4D4D] [overflow-wrap:anywhere]">
											{translation.meaning}
										</p>
										{translation.answer && (
											<p className="text-xs text-[#0D4D4D]/60">
												{t("expressionTranslationAnswerShort", {
													value: translation.answer,
												})}
											</p>
										)}
									</li>
								))}
							</ul>
						)}
					</DetailSection>

					<DetailSection title={t("expressionExamplesTitle")}>
						{examples.length === 0 ? (
							<p className="text-sm text-[#0D4D4D]/60">
								{t("expressionNoExamples")}
							</p>
						) : (
							<ul className="flex flex-col divide-y divide-[#0D4D4D]/10">
								{examples.map((example, index) => (
									<li
										key={example.id ?? index}
										className="flex flex-col gap-1 py-3 first:pt-0 last:pb-0"
									>
										<span className="text-[11px] font-bold uppercase tracking-wide text-[#0D4D4D]/50">
											{t(
												getExpressionExampleTypeLabelKey(
													example.type,
												),
											)}
										</span>
										<p className="break-words text-sm leading-relaxed text-[#0D4D4D] [overflow-wrap:anywhere]">
											{example.content}
										</p>
									</li>
								))}
							</ul>
						)}
					</DetailSection>

					<DetailSection title={t("expressionWordsTitle")}>
						{words.length === 0 ? (
							<p className="text-sm text-[#0D4D4D]/60">
								{t("expressionNoWords")}
							</p>
						) : (
							<ol className="flex flex-wrap gap-2">
								{words.map((word, index) => (
									<li
										key={word.id ?? index}
										className="rounded-full border border-[#0D4D4D]/15 bg-[#F2FEFF] px-3 py-1 text-sm text-[#0D4D4D]"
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
											<span className="text-[#0D4D4D]/55">
												{" · "}
												{word.pronunciation}
											</span>
										)}
									</li>
								))}
							</ol>
						)}
					</DetailSection>

					{relations.length > 0 && (
						<DetailSection title={t("expressionRelationsTitle")}>
							<ul className="flex flex-col divide-y divide-[#0D4D4D]/10">
								{relations.map((relation, index) => (
									<li
										key={relation.id ?? index}
										className="flex flex-wrap items-center gap-2 py-3 first:pt-0 last:pb-0"
									>
										<span className="rounded-full bg-[#D4E8EA] px-2.5 py-0.5 text-[11px] font-semibold text-[#0D4D4D]">
											{relation.relationType === "opposite"
												? t("expressionRelationOpposite")
												: t("expressionRelationRelated")}
										</span>
										<span className="break-words text-sm text-[#0D4D4D] [overflow-wrap:anywhere]">
											{relation.relatedExpression?.text ??
												relation.relatedExpressionId}
										</span>
									</li>
								))}
							</ul>
							<p className="text-xs text-[#0D4D4D]/55">
								{t("expressionRelationsReadOnly")}
							</p>
						</DetailSection>
					)}
				</div>

				<aside className="flex flex-col gap-4">
					<section className="flex flex-col gap-3 rounded-2xl border border-[#0D4D4D]/10 bg-[#D4E8EA] p-5">
						<h2 className="text-xs font-bold uppercase tracking-[0.16em] text-[#0D4D4D]/60">
							{t("expressionDetailsTitle")}
						</h2>
						<DetailFact
							label={t("expressionKindLabel")}
							value={t(getExpressionKindLabelKey(expression.kind))}
						/>
						{expression.region && (
							<DetailFact
								label={t("regionLabel")}
								value={expression.region}
							/>
						)}
						<DetailFact
							label={t("expressionCreatedLabel")}
							value={formatExpressionDate(expression.createdAt)}
						/>
						<DetailFact
							label={t("expressionUpdatedLabel")}
							value={formatExpressionDate(expression.updatedAt)}
						/>
						{typeof expression.viewCount === "number" && (
							<DetailFact
								label={t("expressionViewsLabel")}
								value={String(expression.viewCount)}
							/>
						)}
					</section>

					<section className="flex flex-col gap-3 rounded-2xl border border-[#0D4D4D]/10 bg-white p-5">
						<h2 className="text-xs font-bold uppercase tracking-[0.16em] text-[#0D4D4D]/60">
							{t("expressionThemesTitle")}
						</h2>
						{themes.length === 0 ? (
							<p className="text-xs leading-relaxed text-[#0D4D4D]/60">
								{t("expressionThemesComingSoon")}
							</p>
						) : (
							<ul className="flex flex-wrap gap-2">
								{themes.map((theme) => (
									<li
										key={theme.id}
										className="rounded-full border border-[#0D4D4D]/15 bg-[#F2FEFF] px-2.5 py-0.5 text-xs font-medium text-[#0D4D4D]"
									>
										{theme.name ?? theme.slug ?? theme.id}
									</li>
								))}
							</ul>
						)}
					</section>

					{(expression.originFolktaleId ||
						expression.originNote ||
						expression.speakerName) && (
						<section className="flex flex-col gap-3 rounded-2xl border border-[#0D4D4D]/10 bg-white p-5">
							<h2 className="text-xs font-bold uppercase tracking-[0.16em] text-[#0D4D4D]/60">
								{t("expressionOriginTitle")}
							</h2>
							{expression.speakerName && (
								<DetailFact
									label={t("expressionSpeakerLabel")}
									value={expression.speakerName}
								/>
							)}
							{expression.originFolktaleId && (
								<Link
									href={`/dashboard/folktales/${expression.originFolktaleId}`}
									className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0D4D4D] underline underline-offset-4"
								>
									<IconLink className="h-4 w-4" />
									{t("expressionOriginFolktaleLinked")}
								</Link>
							)}
							{expression.originNote && (
								<p className="break-words text-sm leading-relaxed text-[#0D4D4D]/70 [overflow-wrap:anywhere]">
									{expression.originNote}
								</p>
							)}
						</section>
					)}
				</aside>
			</div>
		</>
	);
}

function DetailSection({
	title,
	children,
}: {
	title: string;
	children: React.ReactNode;
}) {
	return (
		<section className="flex flex-col gap-3 rounded-2xl border border-[#0D4D4D]/10 bg-white p-5 sm:p-7">
			<h2 className="text-sm font-bold uppercase tracking-[0.18em] text-[#0D4D4D]/60">
				{title}
			</h2>
			{children}
		</section>
	);
}

function DetailFact({ label, value }: { label: string; value: string }) {
	return (
		<div className="flex items-start justify-between gap-3 border-b border-[#0D4D4D]/10 pb-2 last:border-b-0 last:pb-0">
			<span className="text-xs font-medium uppercase tracking-wide text-[#0D4D4D]/50">
				{label}
			</span>
			<span className="min-w-0 break-words text-right text-sm text-[#0D4D4D] [overflow-wrap:anywhere]">
				{value}
			</span>
		</div>
	);
}
