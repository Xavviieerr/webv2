"use client";

import Link from "next/link";
import { useTranslation } from "react-i18next";
import {
	ArrowRight,
	Check,
	Clock,
	Loader2,
	Lock,
} from "lucide-react";
import { ApplicationReferenceLookup } from "./ApplicationReferenceLookup";
import { ClassesSection } from "./ClassesSection";
import { ClassApplicationSuccess } from "./classForm/ClassApplicationSuccess";
import { ClassDetailsStep } from "./classForm/ClassDetailsStep";
import { ClassFormStepper } from "./classForm/ClassFormStepper";
import { ClassGoalStep } from "./classForm/ClassGoalStep";
import { ClassLevelStep } from "./classForm/ClassLevelStep";
import { useClassApplicationForm } from "../hooks/useClassApplicationForm";
import { useClassFormOptions } from "../hooks/useClassFormOptions";

/**
 * Classes application section. State, validation and submission live in
 * `useClassApplicationForm`; each step renders its own fields.
 */
export function ClassApplicationForm() {
	const { t } = useTranslation("common");
	const options = useClassFormOptions();
	const {
		form,
		errors,
		step,
		effectivePackage,
		packageLabel,
		selectedPackage,
		isSignedIn,
		isSubmitting,
		submittedApplication,
		submitError,
		markTouched,
		update,
		toggleGoal,
		moveTo,
		goNext,
		goBack,
		handleSubmit,
	} = useClassApplicationForm();

	const signInHref = `/signin?next=${encodeURIComponent("/classes#apply")}`;

	if (submittedApplication) {
		return (
			<ClassesSection id="apply" tone="tint">
				<div className="flex flex-col gap-6">
					<ClassApplicationSuccess application={submittedApplication} />
					<div className="mx-auto w-full max-w-3xl">
						<ApplicationReferenceLookup
							initialReference={
								submittedApplication.referenceNumber || undefined
							}
						/>
					</div>
				</div>
			</ClassesSection>
		);
	}

	return (
		<ClassesSection id="apply" tone="tint">
			<div className="flex flex-col gap-8">
				<div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1fr)_320px] lg:items-stretch">
					<div className="rounded-3xl border border-[#02474F]/10 bg-[#D4E8EA] p-5 shadow-[0_24px_60px_-50px_rgba(2,71,79,0.7)] sm:p-8">
						<div className="flex flex-col gap-2">
							<span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#0E808D]">
								{t("applyEyebrow")}
							</span>
							<h2 className="text-2xl font-semibold text-[#02474F] sm:text-3xl">
								{t("classFormTitle")}
							</h2>
							<p className="text-sm text-[#1A4349]/70">
								{t("classFormDescription")}
							</p>
						</div>

						{selectedPackage && (
							<div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-xl bg-[#F2FEFF] px-4 py-3">
								<p className="text-xs text-[#1A4349]/70">
									{t("selectedPackageLabel")}:{" "}
									<span className="font-bold text-[#02474F]">
										{packageLabel}
									</span>
								</p>
								<Link
									href="#pricing"
									className="text-[11px] font-semibold text-[#0E808D] hover:underline"
								>
									{t("selectedPackageNote")}
								</Link>
							</div>
						)}

						<ClassFormStepper step={step} onMoveTo={moveTo} />

						<div className="mt-4 flex flex-wrap gap-2 lg:hidden">
							<SummaryChip icon={Clock} label={t("summaryTime")} />
							<SummaryChip icon={Check} label={t("summaryFree")} />
							<SummaryChip
								icon={Check}
								label={t("summaryNoPayment")}
							/>
						</div>

						<form
							onSubmit={handleSubmit}
							className="mt-6 flex flex-col gap-5"
						>
							{step === 1 && (
								<ClassGoalStep
									whoFor={form.whoFor}
									goals={form.goals}
									errors={errors}
									audienceOptions={options.audienceOptions}
									goalOptions={options.goalOptions}
									onChangeWhoFor={(value) =>
										update("whoFor", value)
									}
									onToggleGoal={toggleGoal}
									onBlur={markTouched}
								/>
							)}

							{step === 2 && (
								<ClassLevelStep
									form={form}
									errors={errors}
									levelOptions={options.levelOptions}
									dialectOptions={options.dialectOptions}
									practiceOptions={options.practiceOptions}
									sessionOptions={options.sessionOptions}
									onUpdate={update}
									onMarkTouched={markTouched}
								/>
							)}

							{step === 3 && (
								<ClassDetailsStep
									form={form}
									errors={errors}
									effectivePackage={effectivePackage}
									packageOptions={options.packageOptions}
									coachStyleOptions={options.coachStyleOptions}
									onUpdate={update}
									onMarkTouched={markTouched}
								/>
							)}

							{step === 3 && !isSignedIn && (
								<div className="flex items-start gap-3 rounded-xl border border-[#02474F]/15 bg-[#F2FEFF] px-4 py-3">
									<Lock className="mt-0.5 h-4 w-4 shrink-0 text-[#02474F]" />
									<p className="text-xs leading-relaxed text-[#1A4349]/75">
										{t("signInToSubmitClassApplication")}
									</p>
								</div>
							)}

							{submitError && (
								<div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
									{submitError}
								</div>
							)}

							<div className="flex items-center justify-between gap-3 border-t border-[#02474F]/10 pt-5">
								<button
									type="button"
									onClick={goBack}
									disabled={step === 1}
									className="inline-flex items-center justify-center rounded-xl border-2 border-[#02474F]/15 bg-white px-5 py-3 text-sm font-bold text-[#02474F] transition-colors hover:border-[#41A3AD] disabled:cursor-not-allowed disabled:opacity-40"
								>
									{t("backStep")}
								</button>

								{step < 3 ? (
									<button
										type="button"
										onClick={goNext}
										className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3 text-sm font-bold text-primary-foreground transition-colors hover:bg-primary/90"
									>
										{t("nextStep")}
										<ArrowRight className="h-4 w-4" />
									</button>
								) : !isSignedIn ? (
									<Link
										href={signInHref}
										className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3 text-sm font-bold text-primary-foreground transition-colors hover:bg-primary/90"
									>
										<Lock className="h-4 w-4" />
										{t("signInToApplyClass")}
									</Link>
								) : (
									<button
										type="submit"
										disabled={isSubmitting}
										className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3 text-sm font-bold text-primary-foreground transition-colors hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-50"
									>
										{isSubmitting && (
											<Loader2 className="h-4 w-4 animate-spin" />
										)}
										{isSubmitting
											? t("submittingClassApplication")
											: t("submitClassApplication")}
									</button>
								)}
							</div>

							<p className="text-center text-[11px] text-[#1A4349]/50">
								{t("classFormFootnote")}
							</p>
						</form>
					</div>

					{/*
					 * The sidebar is absolutely positioned on desktop so a long
					 * lookup result scrolls inside its own card instead of
					 * stretching the row and leaving blank space under the form.
					 */}
					<div className="relative">
						<aside className="flex flex-col gap-5 lg:absolute lg:inset-0 lg:grid lg:grid-rows-2">
							<div className="hidden flex-col gap-5 rounded-3xl border border-[#02474F]/10 bg-[#D4E8EA] p-6 lg:flex lg:min-h-0 lg:overflow-y-auto">
								<p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#0E808D]">
									{t("summaryTitle")}
								</p>

								<div className="flex flex-col gap-1">
									<span className="text-xs text-[#1A4349]/55">
										{t("selectedPackageLabel")}
									</span>
									<span className="text-lg font-semibold text-[#02474F]">
										{packageLabel}
									</span>
									<Link
										href="#pricing"
										className="mt-1 text-[11px] font-semibold text-[#0E808D] hover:underline"
									>
										{t("selectedPackageNote")}
									</Link>
								</div>

								<div className="flex flex-col gap-2.5 border-t border-[#02474F]/10 pt-5">
									<span className="inline-flex items-center gap-2 text-xs font-semibold text-[#02474F]">
										<Clock className="h-3.5 w-3.5 text-[#0E808D]" />
										{t("summaryTime")}
									</span>
									<span className="inline-flex items-center gap-2 text-xs font-semibold text-[#02474F]">
										<Check className="h-3.5 w-3.5 text-[#0E808D]" />
										{t("summaryFree")}
									</span>
									<span className="inline-flex items-center gap-2 text-xs font-semibold text-[#02474F]">
										<Check className="h-3.5 w-3.5 text-[#0E808D]" />
										{t("summaryNoPayment")}
									</span>
								</div>

								<div className="border-t border-[#02474F]/10 pt-5">
									<p className="text-sm font-semibold text-[#02474F]">
										{t("questionsLabel")}
									</p>
									<Link
										href="#faq"
										className="mt-2 inline-flex items-center gap-1.5 text-xs font-bold text-[#0E808D] hover:underline"
									>
										{t("faqHelpCta")}
										<ArrowRight className="h-3.5 w-3.5" />
									</Link>
								</div>
							</div>

							<ApplicationReferenceLookup
								compact
								className="lg:min-h-0 lg:overflow-y-auto"
							/>
						</aside>
					</div>
				</div>
			</div>
		</ClassesSection>
	);
}

function SummaryChip({
	icon: Icon,
	label,
}: {
	icon: typeof Check;
	label: string;
}) {
	return (
		<span className="inline-flex items-center gap-1.5 rounded-full bg-[#F2FEFF] px-3 py-1.5 text-[11px] font-semibold text-[#02474F]">
			<Icon className="h-3 w-3 text-[#0E808D]" />
			{label}
		</span>
	);
}
