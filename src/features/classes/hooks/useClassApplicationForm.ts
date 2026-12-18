"use client";

import { useEffect, useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { useAppSelector } from "@/types/hooks";
import { classApplicationSchema } from "../schemas/classApplicationSchema";
import { useSubmitClassApplicationMutation } from "../api/classApplicationEndpoints";
import {
	PACKAGE_OPTIONS,
	packageInterestFromSelection,
} from "../constants/options";
import type {
	ClassApplication,
	ClassApplicationFormState,
	ClassApplicationPayload,
} from "../types";
import { useClassesPackage } from "../components/ClassesPackageContext";

export type ClassApplicationStep = 1 | 2 | 3;

export const STEP_FIELDS: Record<
	ClassApplicationStep,
	(keyof ClassApplicationFormState)[]
> = {
	1: ["whoFor", "goals"],
	2: [
		"urhoboLevel",
		"dialect",
		"dialectOther",
		"minutesPerDay",
		"preferredSessionTime",
	],
	3: [
		"fullName",
		"email",
		"whatsappPhone",
		"basedIn",
		"packageInterest",
		"coachStyle",
		"message",
		"consent",
	],
};

export const STEP_KEYS: Record<ClassApplicationStep, string> = {
	1: "stepGoal",
	2: "stepLevel",
	3: "stepDetails",
};

function getSubmitErrorMessage(error: unknown): string | null {
	const data = (
		error as { data?: { message?: string | string[] } } | undefined
	)?.data;
	const message = data?.message;
	return typeof message === "string" && message.trim() ? message : null;
}

/**
 * Owns class application form state, validation triggers, package syncing and
 * the API submission so the form component can stay presentational.
 */
export function useClassApplicationForm() {
	const { t } = useTranslation("common");
	const { selectedPackage } = useClassesPackage();
	const user = useAppSelector((state) => state.auth.user);
	const isSignedIn = Boolean(user);
	const [submitApplication, { isLoading: isSubmitting }] =
		useSubmitClassApplicationMutation();

	const [step, setStep] = useState<ClassApplicationStep>(1);
	const [form, setForm] = useState<ClassApplicationFormState>(() => ({
		fullName: [user?.firstName, user?.lastName].filter(Boolean).join(" "),
		email: user?.email ?? "",
		whatsappPhone: "",
		basedIn: "",
		whoFor: "",
		urhoboLevel: "",
		goals: [],
		dialect: "",
		dialectOther: "",
		preferredSessionTime: "",
		packageInterest: "",
		minutesPerDay: "",
		coachStyle: "",
		message: "",
		consent: false,
	}));
	const [submittedApplication, setSubmittedApplication] =
		useState<ClassApplication | null>(null);
	const [submitError, setSubmitError] = useState<string | null>(null);
	// A field only shows its error after the applicant has interacted with it
	// and left it invalid, so a freshly opened step is never covered in red.
	const [touched, setTouched] = useState<
		Partial<Record<keyof ClassApplicationFormState, boolean>>
	>({});

	useEffect(() => {
		if (!user) return;
		setForm((current) => ({
			...current,
			email: current.email || user.email || "",
			fullName:
				current.fullName ||
				[user.firstName, user.lastName].filter(Boolean).join(" "),
		}));
	}, [user]);

	// A plan chosen in the pricing grid applies until the applicant overrides
	// it in the form, so the two views can never disagree. "Not sure yet" is a
	// valid answer, so it is the default rather than an empty required field.
	const selectedPackageInterest = packageInterestFromSelection(selectedPackage);
	const effectivePackage =
		form.packageInterest || selectedPackageInterest || "not_sure";
	const effectiveForm = useMemo(
		() => ({ ...form, packageInterest: effectivePackage }),
		[form, effectivePackage],
	);

	const formErrors = useMemo(() => {
		const parsed = classApplicationSchema.safeParse(effectiveForm);
		if (parsed.success) return {} as Record<string, string>;

		const fieldErrors: Record<string, string> = {};
		parsed.error.issues.forEach((issue) => {
			fieldErrors[String(issue.path[0])] = issue.message;
		});
		return fieldErrors;
	}, [effectiveForm]);

	const isFormValid = Object.keys(formErrors).length === 0;

	const stepErrors = useMemo(() => {
		const scoped: Record<string, string> = {};
		STEP_FIELDS[step].forEach((field) => {
			if (formErrors[field]) scoped[field] = formErrors[field];
		});
		return scoped;
	}, [formErrors, step]);

	const isStepValid = Object.keys(stepErrors).length === 0;

	// Errors are derived, never accumulated: a field keeps its error only while
	// it is still invalid and has already been visited.
	const errors = useMemo(() => {
		const visible: Record<string, string> = {};
		Object.entries(stepErrors).forEach(([field, message]) => {
			if (touched[field as keyof ClassApplicationFormState]) {
				visible[field] = message;
			}
		});
		return visible;
	}, [stepErrors, touched]);

	const markTouched = (field: keyof ClassApplicationFormState) => {
		setTouched((current) =>
			current[field] ? current : { ...current, [field]: true },
		);
	};

	const update = <Key extends keyof ClassApplicationFormState>(
		key: Key,
		value: ClassApplicationFormState[Key],
	) => {
		setForm((current) => ({ ...current, [key]: value }));
	};

	const toggleGoal = (value: string) => {
		setForm((current) => ({
			...current,
			goals: current.goals.includes(value)
				? current.goals.filter((goal) => goal !== value)
				: [...current.goals, value],
		}));
		markTouched("goals");
	};

	const packageLabel = useMemo(() => {
		const option = PACKAGE_OPTIONS.find(
			(candidate) => candidate.value === effectivePackage,
		);
		return t(option?.labelKey ?? "packageNotSure");
	}, [effectivePackage, t]);

	const scrollToStart = () => {
		document
			.getElementById("apply")
			?.scrollIntoView({ behavior: "smooth", block: "start" });
	};

	const moveTo = (target: ClassApplicationStep) => {
		setStep(target);
		scrollToStart();
	};

	const goNext = () => {
		if (!isStepValid) {
			STEP_FIELDS[step].forEach(markTouched);
			return;
		}
		moveTo((step === 3 ? step : step + 1) as ClassApplicationStep);
	};

	const goBack = () => {
		moveTo((step === 1 ? step : step - 1) as ClassApplicationStep);
	};

	const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
		event.preventDefault();
		setSubmitError(null);

		// Applications are tied to an account, so signed-out visitors can fill
		// the form but cannot send it until they sign in.
		if (!isSignedIn) return;

		if (!isFormValid) {
			STEP_FIELDS[step].forEach(markTouched);
			return;
		}

		const payload: ClassApplicationPayload = {
			fullName: effectiveForm.fullName.trim(),
			email: effectiveForm.email.trim(),
			whatsappPhone: effectiveForm.whatsappPhone.trim(),
			basedIn: effectiveForm.basedIn.trim(),
			whoFor: effectiveForm.whoFor,
			urhoboLevel: effectiveForm.urhoboLevel,
			goals: effectiveForm.goals,
			dialect: effectiveForm.dialect,
			dialectOther:
				effectiveForm.dialect === "other"
					? effectiveForm.dialectOther.trim()
					: "",
			preferredSessionTime: effectiveForm.preferredSessionTime,
			packageInterest: effectivePackage,
			minutesPerDay: Number(effectiveForm.minutesPerDay),
			coachStyle: effectiveForm.coachStyle,
			message: effectiveForm.message.trim(),
		};

		try {
			const saved = await submitApplication(payload).unwrap();
			setSubmittedApplication(saved);
		} catch (error: unknown) {
			setSubmitError(
				getSubmitErrorMessage(error) ?? t("classSubmitFailed"),
			);
		}
	};

	return {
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
	};
}
