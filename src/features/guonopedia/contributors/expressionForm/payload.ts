import type {
	CreateExpressionExample,
	CreateExpressionPayload,
	CreateExpressionTranslation,
	CreateExpressionWord,
	ExpressionKind,
	UpdateExpressionCorePayload,
	UpdateExpressionExamplePayload,
	UpdateExpressionTranslationPayload,
	UpdateExpressionWordPayload,
} from "@/features/guonopedia/expressions/types";
import { isUuid } from "@/features/guonopedia/expressions/utils";
import {
	cleanText,
	type ExampleDraft,
	type ExpressionFormState,
	type TranslationDraft,
	type WordDraft,
} from "./types";

export function buildTranslationPayload(
	entry: TranslationDraft,
): CreateExpressionTranslation | null {
	const language = entry.language.trim();
	const meaning = entry.meaning.trim();
	if (!language || !meaning) return null;

	const payload: CreateExpressionTranslation = { language, meaning };
	const literalTranslation = cleanText(entry.literalTranslation);
	if (literalTranslation) payload.literalTranslation = literalTranslation;
	const answer = cleanText(entry.answer);
	if (answer) payload.answer = answer;
	return payload;
}

export function buildExamplePayload(
	example: ExampleDraft,
	order: number,
): CreateExpressionExample | null {
	const content = example.content.trim();
	const type = example.type.trim();
	if (!content || !type) return null;
	return {
		type: type as CreateExpressionExample["type"],
		content,
		order,
	};
}

export function buildWordPayload(
	word: WordDraft,
	position: number,
): CreateExpressionWord | null {
	const value = word.word.trim();
	if (!value) return null;

	const payload: CreateExpressionWord = { word: value, position };
	const pronunciation = cleanText(word.pronunciation);
	if (pronunciation) payload.pronunciation = pronunciation;
	const linkedWordId = word.linkedWordId.trim();
	if (linkedWordId && isUuid(linkedWordId)) {
		payload.linkedWordId = linkedWordId;
	}
	return payload;
}

/**
 * Build the expression payload the API accepts. Nested relations and themes
 * are intentionally omitted: relations use a separate sub-resource and the
 * theme catalog is not available to contributors yet.
 */
export function buildExpressionPayload(
	form: ExpressionFormState,
): CreateExpressionPayload {
	const payload: CreateExpressionPayload = {
		text: form.text.trim(),
		kind: form.kind as ExpressionKind,
		// The API rejects answers on anything except riddles, and requires an
		// explicit null when clearing an answer after changing kind.
		answer: form.kind === "riddle" ? cleanText(form.answer) ?? null : null,
	};

	const meaning = cleanText(form.meaning);
	if (meaning) payload.meaning = meaning;

	const region = cleanText(form.region);
	if (region) payload.region = region;

	const originNote = cleanText(form.originNote);
	if (originNote) payload.originNote = originNote;

	const originFolktaleId = form.originFolktaleId.trim();
	if (originFolktaleId && isUuid(originFolktaleId)) {
		payload.originFolktaleId = originFolktaleId;
	}

	const variants = form.variants
		.map((variant) => variant.trim())
		.filter(Boolean)
		.filter(
			(variant, index, list) =>
				list.findIndex(
					(item) => item.toLowerCase() === variant.toLowerCase(),
				) === index,
		);
	if (variants.length) payload.variants = variants;

	const translations = form.translations
		.map((entry) =>
			buildTranslationPayload(
				form.kind === "riddle" ? entry : { ...entry, answer: "" },
			),
		)
		.filter((entry): entry is CreateExpressionTranslation => Boolean(entry));
	if (translations.length) payload.translations = translations;

	const examples = form.examples
		.map((example, index) => buildExamplePayload(example, index + 1))
		.filter((entry): entry is CreateExpressionExample => Boolean(entry));
	if (examples.length) payload.examples = examples;

	const words = form.words
		.map((word, index) => buildWordPayload(word, index + 1))
		.filter((entry): entry is CreateExpressionWord => Boolean(entry));
	if (words.length) payload.words = words;

	return payload;
}

export function buildCoreUpdatePayload(
	form: ExpressionFormState,
): UpdateExpressionCorePayload {
	const variants = form.variants
		.map((variant) => variant.trim())
		.filter(Boolean)
		.filter(
			(variant, index, list) =>
				list.findIndex(
					(item) => item.toLowerCase() === variant.toLowerCase(),
				) === index,
		);

	const originFolktaleId = form.originFolktaleId.trim();

	return {
		text: form.text.trim(),
		kind: form.kind as ExpressionKind,
		meaning: cleanText(form.meaning) ?? null,
		// The API rejects answers on anything except riddles, and requires an
		// explicit null when clearing an answer after changing kind.
		answer: form.kind === "riddle" ? cleanText(form.answer) ?? null : null,
		variants,
		region: cleanText(form.region) ?? null,
		originNote: cleanText(form.originNote) ?? null,
		originFolktaleId: isUuid(originFolktaleId) ? originFolktaleId : null,
	};
}

export function buildWordUpdatePayload(
	word: WordDraft,
	position: number,
): UpdateExpressionWordPayload {
	const linkedWordId = word.linkedWordId.trim();
	return {
		word: word.word.trim(),
		position,
		pronunciation: cleanText(word.pronunciation) ?? null,
		linkedWordId: isUuid(linkedWordId) ? linkedWordId : null,
	};
}

export function buildExampleUpdatePayload(
	example: ExampleDraft,
	order: number,
): UpdateExpressionExamplePayload {
	return {
		type: example.type as UpdateExpressionExamplePayload["type"],
		content: example.content.trim(),
		order,
	};
}

export function buildTranslationUpdatePayload(
	entry: TranslationDraft,
): UpdateExpressionTranslationPayload {
	return {
		meaning: entry.meaning.trim(),
		literalTranslation: cleanText(entry.literalTranslation) ?? null,
		answer: cleanText(entry.answer) ?? null,
	};
}
