"use client";

import { useMemo, useRef, useState } from "react";
import {
	CORE_STEP,
	EMPTY_EXAMPLE,
	EMPTY_EXPRESSION_FORM,
	EMPTY_TRANSLATION,
	EMPTY_WORD,
	REVIEW_STEP,
	TRANSLATIONS_STEP,
	WORDS_STEP,
	type ExampleDraft,
	type ExpressionFormState,
	type ExpressionStep,
	type TranslationDraft,
	type WordDraft,
} from "./types";
import {
	getCoreErrors,
	getExampleErrors,
	getReadinessIssues,
	getTranslationErrors,
	getWordErrors,
} from "./validation";

interface UseExpressionDraftOptions {
	initialForm?: ExpressionFormState;
}

/**
 * Owns every piece of state and every mutation of the expression draft form.
 * Create and edit share this hook so validation and navigation cannot drift.
 */
export function useExpressionDraft({
	initialForm = EMPTY_EXPRESSION_FORM,
}: UseExpressionDraftOptions = {}) {
	const [form, setForm] = useState<ExpressionFormState>(initialForm);
	const [step, setStep] = useState<ExpressionStep>(1);
	const [attempted, setAttempted] = useState<Record<number, boolean>>({});
	const [touched, setTouched] = useState<Record<string, boolean>>({});
	const [submitError, setSubmitError] = useState<string | null>(null);
	const formTopRef = useRef<HTMLDivElement | null>(null);

	const update = <K extends keyof ExpressionFormState>(
		key: K,
		value: ExpressionFormState[K],
	) => {
		setForm((current) => ({ ...current, [key]: value }));
	};

	const markTouched = (key: string) => {
		setTouched((current) =>
			current[key] ? current : { ...current, [key]: true },
		);
	};

	const showError = (key: string, stepNumber: ExpressionStep) =>
		Boolean(touched[key] || attempted[stepNumber]);

	const coreErrors = useMemo(() => getCoreErrors(form), [form]);
	const translationErrors = useMemo(
		() => getTranslationErrors(form.translations),
		[form.translations],
	);
	const exampleErrors = useMemo(
		() => getExampleErrors(form.examples),
		[form.examples],
	);
	const wordErrors = useMemo(() => getWordErrors(form.words), [form.words]);
	const readinessIssues = useMemo(() => getReadinessIssues(form), [form]);

	const coreStepValid = Object.keys(coreErrors).length === 0;
	const translationsStepValid =
		Object.keys(translationErrors).length === 0;
	const wordsStepValid =
		Object.keys(exampleErrors).length === 0 &&
		Object.keys(wordErrors).length === 0;

	const isFormValid =
		coreStepValid && translationsStepValid && wordsStepValid;

	const scrollToTop = () => {
		formTopRef.current?.scrollIntoView({
			behavior: "smooth",
			block: "start",
		});
	};

	const goNext = () => {
		const valid =
			step === CORE_STEP
				? coreStepValid
				: step === TRANSLATIONS_STEP
					? translationsStepValid
					: step === WORDS_STEP
						? wordsStepValid
						: true;

		if (!valid) {
			setAttempted((current) => ({ ...current, [step]: true }));
			return;
		}

		setStep((current) => Math.min(REVIEW_STEP, current + 1) as ExpressionStep);
		scrollToTop();
	};

	const goBack = () => {
		setStep((current) => Math.max(1, current - 1) as ExpressionStep);
		scrollToTop();
	};

	const selectStep = (next: ExpressionStep) => {
		if (next < step) {
			setStep(next);
			scrollToTop();
		}
	};

	const addVariant = () => {
		const value = form.variantInput.trim();
		if (!value) return;

		if (
			form.variants.some(
				(variant) => variant.toLowerCase() === value.toLowerCase(),
			)
		) {
			update("variantInput", "");
			return;
		}

		update("variants", [...form.variants, value]);
		update("variantInput", "");
	};

	const handleVariantKeyDown = (
		event: React.KeyboardEvent<HTMLInputElement>,
	) => {
		if (event.key === "Enter" || event.key === ",") {
			event.preventDefault();
			addVariant();
			return;
		}
		if (event.key === "Backspace" && !form.variantInput && form.variants.length) {
			update("variants", form.variants.slice(0, -1));
		}
	};

	const removeVariant = (variant: string) => {
		update(
			"variants",
			form.variants.filter((item) => item !== variant),
		);
	};

	const addTranslation = () => {
		update("translations", [
			...form.translations,
			{ ...EMPTY_TRANSLATION, language: "" },
		]);
	};

	const updateTranslation = (
		index: number,
		patch: Partial<TranslationDraft>,
	) => {
		update(
			"translations",
			form.translations.map((entry, currentIndex) =>
				currentIndex === index ? { ...entry, ...patch } : entry,
			),
		);
	};

	const removeTranslation = (index: number) => {
		update(
			"translations",
			form.translations.filter((_, currentIndex) => currentIndex !== index),
		);
	};

	const addExample = () => {
		update("examples", [...form.examples, { ...EMPTY_EXAMPLE }]);
	};

	const updateExample = (index: number, patch: Partial<ExampleDraft>) => {
		update(
			"examples",
			form.examples.map((entry, currentIndex) =>
				currentIndex === index ? { ...entry, ...patch } : entry,
			),
		);
	};

	const removeExample = (index: number) => {
		update(
			"examples",
			form.examples.filter((_, currentIndex) => currentIndex !== index),
		);
	};

	const addWord = () => {
		update("words", [...form.words, { ...EMPTY_WORD }]);
	};

	const updateWord = (index: number, patch: Partial<WordDraft>) => {
		update(
			"words",
			form.words.map((entry, currentIndex) =>
				currentIndex === index ? { ...entry, ...patch } : entry,
			),
		);
	};

	const removeWord = (index: number) => {
		update(
			"words",
			form.words.filter((_, currentIndex) => currentIndex !== index),
		);
	};

	/** Jump to the first step that blocks saving and reveal its errors. */
	const focusFirstInvalidStep = () => {
		setAttempted({
			[CORE_STEP]: true,
			[TRANSLATIONS_STEP]: true,
			[WORDS_STEP]: true,
		});
		setStep(
			!coreStepValid
				? CORE_STEP
				: !translationsStepValid
					? TRANSLATIONS_STEP
					: WORDS_STEP,
		);
		scrollToTop();
	};

	return {
		form,
		setForm,
		update,
		step,
		setStep,
		selectStep,
		goNext,
		goBack,
		touched,
		markTouched,
		showError,
		submitError,
		setSubmitError,
		coreErrors,
		translationErrors,
		exampleErrors,
		wordErrors,
		readinessIssues,
		coreStepValid,
		translationsStepValid,
		wordsStepValid,
		isFormValid,
		formTopRef,
		addVariant,
		handleVariantKeyDown,
		removeVariant,
		addTranslation,
		updateTranslation,
		removeTranslation,
		addExample,
		updateExample,
		removeExample,
		addWord,
		updateWord,
		removeWord,
		focusFirstInvalidStep,
	};
}

export type ExpressionDraftController = ReturnType<typeof useExpressionDraft>;
