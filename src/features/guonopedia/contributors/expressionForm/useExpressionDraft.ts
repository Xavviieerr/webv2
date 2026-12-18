"use client";

import { useMemo, useRef, useState } from "react";
import {
	CORE_STEP,
	EMPTY_EXAMPLE,
	EMPTY_EXAMPLE_TRANSLATION,
	EMPTY_EXPRESSION_FORM,
	EMPTY_TRANSLATION,
	EMPTY_WORD,
	EMPTY_WORD_TRANSLATION,
	REVIEW_STEP,
	TRANSLATIONS_STEP,
	WORDS_STEP,
	type ExampleDraft,
	type ExampleTranslationDraft,
	type ExpressionFormState,
	type ExpressionStep,
	type RelationDraft,
	type TranslationDraft,
	type WordDraft,
	type WordTranslationDraft,
} from "./types";
import {
	getCoreErrors,
	getExampleErrors,
	getReadinessIssues,
	getRelationErrors,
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
	const relationErrors = useMemo(
		() => getRelationErrors(form.relations),
		[form.relations],
	);
	const readinessIssues = useMemo(() => getReadinessIssues(form), [form]);

	const coreStepValid = Object.keys(coreErrors).length === 0;
	const translationsStepValid =
		Object.keys(translationErrors).length === 0;
	const wordsStepValid =
		Object.keys(exampleErrors).length === 0 &&
		Object.keys(wordErrors).length === 0 &&
		Object.keys(relationErrors).length === 0;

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

	const addTranslation = (language = "") => {
		update("translations", [
			...form.translations,
			{ ...EMPTY_TRANSLATION, language },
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

	const toggleTheme = (themeId: string) => {
		update(
			"themeIds",
			form.themeIds.includes(themeId)
				? form.themeIds.filter((id) => id !== themeId)
				: [...form.themeIds, themeId],
		);
	};

	const addRelation = (relation: RelationDraft) => {
		update("relations", [...form.relations, relation]);
	};

	const updateRelation = (index: number, patch: Partial<RelationDraft>) => {
		update(
			"relations",
			form.relations.map((entry, currentIndex) =>
				currentIndex === index ? { ...entry, ...patch } : entry,
			),
		);
	};

	const removeRelation = (index: number) => {
		update(
			"relations",
			form.relations.filter((_, currentIndex) => currentIndex !== index),
		);
	};

	const addWordTranslation = (wordIndex: number) => {
		const word = form.words[wordIndex];
		if (!word) return;
		updateWord(wordIndex, {
			translations: [
				...word.translations,
				{ ...EMPTY_WORD_TRANSLATION },
			],
		});
	};

	const updateWordTranslation = (
		wordIndex: number,
		translationIndex: number,
		patch: Partial<WordTranslationDraft>,
	) => {
		const word = form.words[wordIndex];
		if (!word) return;
		updateWord(wordIndex, {
			translations: word.translations.map((entry, index) =>
				index === translationIndex ? { ...entry, ...patch } : entry,
			),
		});
	};

	const removeWordTranslation = (
		wordIndex: number,
		translationIndex: number,
	) => {
		const word = form.words[wordIndex];
		if (!word) return;
		updateWord(wordIndex, {
			translations: word.translations.filter(
				(_, index) => index !== translationIndex,
			),
		});
	};

	const addExampleTranslation = (exampleIndex: number) => {
		const example = form.examples[exampleIndex];
		if (!example) return;
		updateExample(exampleIndex, {
			translations: [
				...example.translations,
				{ ...EMPTY_EXAMPLE_TRANSLATION },
			],
		});
	};

	const updateExampleTranslation = (
		exampleIndex: number,
		translationIndex: number,
		patch: Partial<ExampleTranslationDraft>,
	) => {
		const example = form.examples[exampleIndex];
		if (!example) return;
		updateExample(exampleIndex, {
			translations: example.translations.map((entry, index) =>
				index === translationIndex ? { ...entry, ...patch } : entry,
			),
		});
	};

	const removeExampleTranslation = (
		exampleIndex: number,
		translationIndex: number,
	) => {
		const example = form.examples[exampleIndex];
		if (!example) return;
		updateExample(exampleIndex, {
			translations: example.translations.filter(
				(_, index) => index !== translationIndex,
			),
		});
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
		relationErrors,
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
		toggleTheme,
		addRelation,
		updateRelation,
		removeRelation,
		addWordTranslation,
		updateWordTranslation,
		removeWordTranslation,
		addExampleTranslation,
		updateExampleTranslation,
		removeExampleTranslation,
		focusFirstInvalidStep,
	};
}

export type ExpressionDraftController = ReturnType<typeof useExpressionDraft>;
