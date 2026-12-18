"use client";

import Link from "next/link";
import { useTranslation } from "react-i18next";
import {
	IconAlertTriangle,
	IconArrowLeft,
	IconArrowRight,
	IconLoader2,
	IconMessage,
} from "@tabler/icons-react";
import { EXPRESSION_STEPS, REVIEW_STEP } from "../../expressionForm/types";
import type { ExpressionDraftController } from "../../expressionForm/useExpressionDraft";
import { CoreStep } from "./CoreStep";
import { ReviewStep } from "./ReviewStep";
import { StepIndicator } from "./StepIndicator";
import { TranslationsExamplesStep } from "./TranslationsExamplesStep";
import { WordsOriginStep } from "./WordsOriginStep";

interface ExpressionFormShellProps {
	draft: ExpressionDraftController;
	listHref: string;
	titleKey: string;
	descriptionKey: string;
	submitLabelKey: string;
	submittingLabelKey: string;
	submitHintKey?: string;
	/** Present while editing so relation search can exclude the entry itself. */
	expressionId?: string;
	isSubmitting: boolean;
	onSubmit: (event: React.FormEvent<HTMLFormElement>) => void;
}

export function ExpressionFormShell({
	draft,
	listHref,
	titleKey,
	descriptionKey,
	submitLabelKey,
	submittingLabelKey,
	submitHintKey,
	expressionId,
	isSubmitting,
	onSubmit,
}: ExpressionFormShellProps) {
	const { t } = useTranslation("common");
	const { step, selectStep, goBack, submitError, formTopRef } = draft;
	const currentStep = EXPRESSION_STEPS[step - 1];
	const progress = Math.round((step / EXPRESSION_STEPS.length) * 100);

	return (
		<main className="mx-auto flex w-full max-w-5xl flex-col gap-6 px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
			<Link
				href={listHref}
				className="inline-flex w-fit items-center gap-2 text-sm font-medium text-primary/70 transition-colors hover:text-primary"
			>
				<IconArrowLeft className="h-4 w-4" />
				{t("backToMyExpressions")}
			</Link>

			<header className="flex flex-col items-start gap-5 sm:flex-row sm:items-center sm:justify-between">
				<div className="flex items-start gap-4">
					<span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-primary text-base-yellow">
						<IconMessage className="h-8 w-8" />
					</span>
					<div className="flex flex-col gap-1.5">
						<p className="text-[11px] font-bold uppercase tracking-[0.2em] text-primary/55">
							{t("expressions")}
						</p>
						<h1 className="text-2xl font-semibold leading-tight text-primary sm:text-3xl">
							{t(titleKey)}
						</h1>
						<p className="max-w-2xl text-sm leading-relaxed text-primary/70 sm:text-base">
							{t(descriptionKey)}
						</p>
					</div>
				</div>

				<div className="flex shrink-0 flex-col items-start gap-1.5 rounded-2xl border border-dashed border-primary/25 bg-secondary-foreground/5 px-4 py-3 sm:items-end">
					<span className="text-[10px] font-bold uppercase tracking-[0.16em] text-primary/50">
						{t("stepCounter", {
							current: step,
							total: EXPRESSION_STEPS.length,
						})}
					</span>
					<span className="text-sm font-semibold text-primary">
						{t(currentStep.labelKey)}
					</span>
					<span className="mt-1 h-1.5 w-28 overflow-hidden rounded-full bg-primary/10">
						<span
							className="block h-full rounded-full bg-primary-2 transition-all duration-500"
							style={{ width: `${progress}%` }}
						/>
					</span>
				</div>
			</header>

			<StepIndicator step={step} onSelect={selectStep} />

			<div ref={formTopRef} className="scroll-mt-6" />

			<form
				onSubmit={onSubmit}
				noValidate
				className="flex flex-col gap-6"
			>
				<div className="flex flex-wrap items-center justify-between gap-2">
					<div className="flex items-center gap-3">
						<span className="flex h-9 w-9 items-center justify-center rounded-2xl bg-primary text-xs font-bold text-base-yellow">
							{String(step).padStart(2, "0")}
						</span>
						<h2 className="text-lg font-semibold text-primary sm:text-xl">
							{t(currentStep.labelKey)}
						</h2>
					</div>
					<span className="text-[11px] font-medium text-primary/45">
						{t("requiredFieldsHint")}
					</span>
				</div>

				{step === 1 && <CoreStep draft={draft} />}
				{step === 2 && <TranslationsExamplesStep draft={draft} />}
				{step === 3 && (
					<WordsOriginStep
						draft={draft}
						expressionId={expressionId}
					/>
				)}
				{step === 4 && (
					<ReviewStep draft={draft} onEdit={selectStep} />
				)}

				{submitError && (
					<div className="flex items-start gap-2 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
						<IconAlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
						<span>{submitError}</span>
					</div>
				)}

				<div className="flex flex-wrap items-center justify-between gap-4 border-t border-primary/10 pt-5">
					<Link
						href={listHref}
						className="text-sm font-medium text-primary/60 transition-colors hover:text-primary"
					>
						{t("backToMyExpressions")}
					</Link>

					<div className="flex flex-col items-end gap-2">
						<div className="flex items-center gap-2">
							{step > 1 && (
								<button
									type="button"
									onClick={goBack}
									disabled={isSubmitting}
									className="rounded-full border border-primary/20 bg-secondary-foreground/5 px-5 py-2.5 text-sm font-semibold text-primary transition-colors hover:border-primary/40 hover:bg-secondary-foreground/10 disabled:opacity-50"
								>
									{t("backStep")}
								</button>
							)}

							{step < REVIEW_STEP ? (
								<button
									type="submit"
									className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-2.5 text-sm font-semibold text-base-yellow transition-all hover:-translate-y-0.5 hover:bg-primary/90"
								>
									{t("nextStep")}
									<IconArrowRight className="h-4 w-4" />
								</button>
							) : (
								<button
									type="submit"
									disabled={isSubmitting}
									className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-2.5 text-sm font-semibold text-base-yellow transition-all hover:-translate-y-0.5 hover:bg-primary/90 disabled:translate-y-0 disabled:opacity-60"
								>
									{isSubmitting ? (
										<>
											<IconLoader2 className="h-4 w-4 animate-spin" />
											{t(submittingLabelKey)}
										</>
									) : (
										<>
											{t(submitLabelKey)}
											<IconArrowRight className="h-4 w-4" />
										</>
									)}
								</button>
							)}
						</div>
						{step === REVIEW_STEP && submitHintKey && (
							<p className="max-w-xs text-right text-xs leading-relaxed text-primary/55">
								{t(submitHintKey)}
							</p>
						)}
					</div>
				</div>
			</form>
		</main>
	);
}
