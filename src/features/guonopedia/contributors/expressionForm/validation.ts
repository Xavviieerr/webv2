import { expressionCoreDraftSchema } from "../schemas/expressionSchema";
import { isUuid } from "@/features/guonopedia/expressions/utils";
import {
	EXPRESSION_EXAMPLE_TYPES,
	EXPRESSION_LANGUAGES,
} from "@/features/guonopedia/expressions/types";
import type {
	ExampleDraft,
	ExpressionFormState,
	TranslationDraft,
	WordDraft,
} from "./types";

export function getCoreErrors(form: ExpressionFormState): Record<string, string> {
	const parsed = expressionCoreDraftSchema.safeParse({
		text: form.text,
		kind: form.kind,
		meaning: form.meaning,
	});

	if (parsed.success) return {};

	const fieldErrors: Record<string, string> = {};
	parsed.error.issues.forEach((issue) => {
		fieldErrors[String(issue.path[0])] = issue.message;
	});
	return fieldErrors;
}

export function getTranslationErrors(
	translations: TranslationDraft[],
): Record<string, string> {
	const errors: Record<string, string> = {};
	const seenLanguages = new Set<string>();

	translations.forEach((entry, index) => {
		const language = entry.language.trim();
		const meaning = entry.meaning.trim();
		const hasAnyValue = Boolean(
			language ||
				meaning ||
				entry.literalTranslation.trim() ||
				entry.answer.trim(),
		);

		if (!hasAnyValue) return;

		if (!language) {
			errors[`translation-${index}-language`] = "requiredField";
		} else if (
			!(EXPRESSION_LANGUAGES as readonly string[]).includes(language)
		) {
			errors[`translation-${index}-language`] = "requiredField";
		} else if (seenLanguages.has(language)) {
			errors[`translation-${index}-language`] =
				"expressionDuplicateLanguage";
		} else {
			seenLanguages.add(language);
		}

		if (!meaning) {
			errors[`translation-${index}-meaning`] = "requiredField";
		} else if (meaning.length < 2) {
			errors[`translation-${index}-meaning`] = "expressionMeaningMin";
		}
	});

	return errors;
}

export function getExampleErrors(
	examples: ExampleDraft[],
): Record<string, string> {
	const errors: Record<string, string> = {};

	examples.forEach((example, index) => {
		const hasAnyValue = Boolean(example.type.trim() || example.content.trim());
		if (!hasAnyValue) return;

		if (
			!example.type ||
			!(EXPRESSION_EXAMPLE_TYPES as readonly string[]).includes(
				example.type,
			)
		) {
			errors[`example-${index}-type`] = "requiredField";
		}

		if (!example.content.trim()) {
			errors[`example-${index}-content`] = "requiredField";
		}
	});

	return errors;
}

export function getWordErrors(words: WordDraft[]): Record<string, string> {
	const errors: Record<string, string> = {};

	words.forEach((word, index) => {
		const hasAnyValue = Boolean(
			word.word.trim() ||
				word.pronunciation.trim() ||
				word.linkedWordId.trim(),
		);

		if (!hasAnyValue) return;

		if (!word.word.trim()) {
			errors[`word-${index}-word`] = "requiredField";
		}

		if (word.linkedWordId.trim() && !isUuid(word.linkedWordId.trim())) {
			errors[`word-${index}-linkedWordId`] = "expressionInvalidWordLink";
		}
	});

	return errors;
}

/**
 * Review-screen readiness notices. These do not block saving a draft; they
 * explain what the backend will require before the entry is accepted for
 * review.
 */
export function getReadinessIssues(form: ExpressionFormState): string[] {
	const issues: string[] = [];

	const hasEnglish = form.translations.some(
		(entry) =>
			entry.language === "english" && entry.meaning.trim().length >= 2,
	);
	if (!hasEnglish) issues.push("expressionReadinessEnglish");

	// Themes are mandatory server-side, but there is no contributor theme
	// catalog yet, so every draft is missing this requirement.
	issues.push("expressionReadinessTheme");

	return issues;
}
