import type {
	AddExpressionRelationPayload,
	CreateExampleTranslationPayload,
	CreateExpressionExample,
	CreateExpressionPayload,
	CreateExpressionTranslation,
	CreateExpressionWord,
	CreateExpressionWordTranslation,
	CreateWordTranslationPayload,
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
	type RelationDraft,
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

export function buildWordTranslationPayload(
	entry: WordDraft["translations"][number],
): CreateWordTranslationPayload | null {
	const language = entry.language.trim();
	const gloss = entry.gloss.trim();
	if (!language || !gloss) return null;
	return { language, gloss };
}

export function buildExampleTranslationPayload(
	entry: ExampleDraft["translations"][number],
): CreateExampleTranslationPayload | null {
	const language = entry.language.trim();
	const content = entry.content.trim();
	if (!language || !content) return null;
	return { language, content };
}

export function buildExamplePayload(
	example: ExampleDraft,
	order: number,
): CreateExpressionExample | null {
	const content = example.content.trim();
	const type = example.type.trim();
	if (!content || !type) return null;

	const payload: CreateExpressionExample = {
		type: type as CreateExpressionExample["type"],
		content,
		order,
	};

	const seenLanguages = new Set<string>();
	const translations = example.translations
		.map(buildExampleTranslationPayload)
		.filter((entry): entry is CreateExampleTranslationPayload => {
			if (!entry || seenLanguages.has(entry.language)) return false;
			seenLanguages.add(entry.language);
			return true;
		});
	if (translations.length) payload.translations = translations;

	return payload;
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

	const seenLanguages = new Set<string>();
	const translations = word.translations
		.map(buildWordTranslationPayload)
		.filter((entry): entry is CreateExpressionWordTranslation => {
			if (!entry || seenLanguages.has(entry.language)) return false;
			seenLanguages.add(entry.language);
			return true;
		});
	if (translations.length) payload.translations = translations;

	return payload;
}

function uniqueStrings(values: string[]): string[] {
	return Array.from(
		new Set(values.map((value) => value.trim()).filter(Boolean)),
	);
}

function parseDuration(value: string): number | undefined {
	const trimmed = value.trim();
	if (!trimmed) return undefined;
	const parsed = Number(trimmed);
	if (!Number.isFinite(parsed) || parsed < 0) return undefined;
	return parsed;
}

/**
 * Build the expression payload the API accepts. Nested translations, words,
 * examples and theme ids are sent inline. Relations cannot be sent here; they
 * are created through `/expressions/{id}/related` after the draft exists.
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

	const audioUrl = cleanText(form.audioUrl);
	if (audioUrl) payload.audioUrl = audioUrl;

	const audioDurationSeconds = parseDuration(form.audioDurationSeconds);
	if (audioDurationSeconds !== undefined) {
		payload.audioDurationSeconds = audioDurationSeconds;
	}

	const speakerName = cleanText(form.speakerName);
	if (speakerName) payload.speakerName = speakerName;

	const originNote = cleanText(form.originNote);
	if (originNote) payload.originNote = originNote;

	const originFolktaleId = form.originFolktaleId.trim();
	if (originFolktaleId) {
		payload.originFolktaleId = originFolktaleId;
	}

	const variants = uniqueStrings(form.variants);
	if (variants.length) payload.variants = variants;

	const themeIds = uniqueStrings(form.themeIds);
	if (themeIds.length) payload.themeIds = themeIds;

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
	const variants = uniqueStrings(form.variants);

	const originFolktaleId = form.originFolktaleId.trim();

	const payload: UpdateExpressionCorePayload = {
		text: form.text.trim(),
		kind: form.kind as ExpressionKind,
		meaning: cleanText(form.meaning) ?? null,
		// The API rejects answers on anything except riddles, and requires an
		// explicit null when clearing an answer after changing kind.
		answer: form.kind === "riddle" ? cleanText(form.answer) ?? null : null,
		variants,
		region: cleanText(form.region) ?? null,
		originNote: cleanText(form.originNote) ?? null,
		originFolktaleId: originFolktaleId || null,
	};

	const audioUrl = cleanText(form.audioUrl);
	if (audioUrl) payload.audioUrl = audioUrl;

	const audioDurationSeconds = parseDuration(form.audioDurationSeconds);
	if (audioDurationSeconds !== undefined) {
		payload.audioDurationSeconds = audioDurationSeconds;
	}

	const speakerName = cleanText(form.speakerName);
	if (speakerName) payload.speakerName = speakerName;

	return payload;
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

export function buildRelationPayload(
	relation: RelationDraft,
): AddExpressionRelationPayload {
	return {
		relatedExpressionId: relation.relatedExpressionId.trim(),
		relationType: relation.relationType,
		// The DTO lists `note` as required; the API accepts an empty string.
		note: cleanText(relation.note) ?? "",
	};
}
