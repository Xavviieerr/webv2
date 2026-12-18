import { expressionCoreDraftSchema } from "../schemas/expressionSchema";
import { isUuid } from "@/features/guonopedia/expressions/utils";
import {
	EXPRESSION_EXAMPLE_TYPES,
	EXPRESSION_LANGUAGES,
	EXPRESSION_RELATION_TYPES,
} from "@/features/guonopedia/expressions/types";
import type {
	ExampleDraft,
	ExpressionFormState,
	TranslationDraft,
	WordDraft,
} from "./types";

function isSupportedLanguage(language: string): boolean {
	return (EXPRESSION_LANGUAGES as readonly string[]).includes(language);
}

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
		} else if (!isSupportedLanguage(language)) {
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

		const seenLanguages = new Set<string>(
			example.translations
				.filter((translation) => translation.id)
				.map((translation) => translation.language),
		);

		example.translations.forEach((translation, translationIndex) => {
			if (translation.id) return;

			const key = `example-${index}-translation-${translationIndex}`;
			const language = translation.language.trim();
			const content = translation.content.trim();
			if (!language && !content) return;

			if (!language || !isSupportedLanguage(language)) {
				errors[`${key}-language`] = "requiredField";
			} else if (seenLanguages.has(language)) {
				errors[`${key}-language`] = "expressionDuplicateLanguage";
			} else {
				seenLanguages.add(language);
			}

			if (!content) {
				errors[`${key}-content`] = "requiredField";
			}
		});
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

		const seenLanguages = new Set<string>(
			word.translations
				.filter((translation) => translation.id)
				.map((translation) => translation.language),
		);

		word.translations.forEach((translation, translationIndex) => {
			if (translation.id) return;

			const key = `word-${index}-translation-${translationIndex}`;
			const language = translation.language.trim();
			const gloss = translation.gloss.trim();
			if (!language && !gloss) return;

			if (!language || !isSupportedLanguage(language)) {
				errors[`${key}-language`] = "requiredField";
			} else if (seenLanguages.has(language)) {
				errors[`${key}-language`] = "expressionDuplicateLanguage";
			} else {
				seenLanguages.add(language);
			}

			if (!gloss) {
				errors[`${key}-gloss`] = "requiredField";
			}
		});
	});

	return errors;
}

export function getRelationErrors(
	relations: ExpressionFormState["relations"],
): Record<string, string> {
	const errors: Record<string, string> = {};
	const seenTargets = new Set<string>();

	relations.forEach((relation, index) => {
		const target = relation.relatedExpressionId.trim();
		if (!target) {
			errors[`relation-${index}-target`] = "requiredField";
			return;
		}

		if (seenTargets.has(target)) {
			errors[`relation-${index}-target`] = "expressionDuplicateRelation";
		} else {
			seenTargets.add(target);
		}

		if (
			!relation.relationType ||
			!(EXPRESSION_RELATION_TYPES as readonly string[]).includes(
				relation.relationType,
			)
		) {
			errors[`relation-${index}-type`] = "requiredField";
		}
	});

	return errors;
}

/**
 * Review-screen readiness notices. These do not block saving a draft; they
 * explain what the backend requires before an entry is accepted for review.
 */
export function getReadinessIssues(form: ExpressionFormState): string[] {
	const issues: string[] = [];

	const hasEnglish = form.translations.some(
		(entry) =>
			entry.language === "english" && entry.meaning.trim().length >= 2,
	);
	if (!hasEnglish) issues.push("expressionReadinessEnglish");

	if (form.themeIds.length === 0) issues.push("expressionReadinessTheme");

	return issues;
}
