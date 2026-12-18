"use client";

import { useTranslation } from "react-i18next";
import { IconMessage } from "@tabler/icons-react";
import {
	getExpressionKindLabelKey,
	getExpressionLanguageLabelKey,
} from "../constants";
import type { ResolvedExpressionDetail } from "../types";
import { ExpressionLanguageSwitcher } from "./expression-language-switcher";

interface ExpressionDetailHeaderProps {
	expression: ResolvedExpressionDetail;
	meaning: string;
	literal: string;
	languages: string[];
	activeLanguage: string;
	onLanguageChange: (language: string) => void;
	isSwitching?: boolean;
}

export function ExpressionDetailHeader({
	expression,
	meaning,
	literal,
	languages,
	activeLanguage,
	onLanguageChange,
	isSwitching,
}: ExpressionDetailHeaderProps) {
	const { t } = useTranslation("common");

	return (
		<header className="relative overflow-hidden rounded-[2rem] border border-primary/10 bg-secondary-foreground/10 px-6 py-8 sm:px-10 sm:py-10">
			<div className="relative z-10 flex flex-col gap-4">
				<div className="flex flex-wrap items-center gap-2">
					<span className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-base-yellow">
						<IconMessage className="h-5 w-5" />
					</span>
					<span className="rounded-full border border-dashed border-primary/25 bg-secondary-foreground/10 px-2.5 py-0.5 text-[11px] font-semibold text-primary">
						{t(getExpressionKindLabelKey(expression.kind))}
					</span>
					{expression.shownLanguage && (
						<span className="rounded-full border border-dashed border-primary-2/50 bg-primary-2/10 px-2.5 py-0.5 text-[11px] font-semibold text-primary">
							{t(
								getExpressionLanguageLabelKey(
									expression.shownLanguage,
								),
							)}
						</span>
					)}
				</div>

				<h1 className="break-words text-2xl font-semibold leading-snug text-primary sm:text-3xl [overflow-wrap:anywhere]">
					{expression.text}
				</h1>

				{meaning && (
					<p className="max-w-3xl whitespace-pre-line break-words text-sm leading-relaxed text-primary/70 sm:text-base [overflow-wrap:anywhere]">
						{meaning}
					</p>
				)}

				{literal && (
					<p className="text-xs text-primary/55">
						{t("expressionLiteralShort", { value: literal })}
					</p>
				)}

				<div className="flex flex-wrap items-center justify-between gap-3">
					<ExpressionLanguageSwitcher
						languages={languages}
						activeLanguage={activeLanguage}
						onChange={onLanguageChange}
						isSwitching={isSwitching}
					/>
				</div>

				{/* Audio capture/playback is out of scope for now. */}
			</div>
			<div
				aria-hidden
				className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-secondary-foreground-50"
			/>
		</header>
	);
}
