import type { ExpressionDetail } from "@/features/guonopedia/expressions/types";

export interface TranslationDraft {
	id?: string;
	language: string;
	meaning: string;
	literalTranslation: string;
	answer: string;
}

export interface WordTranslationDraft {
	id?: string;
	language: string;
	gloss: string;
}

export interface ExampleTranslationDraft {
	id?: string;
	language: string;
	content: string;
}

export interface ExampleDraft {
	id?: string;
	type: string;
	content: string;
	translations: ExampleTranslationDraft[];
}

export interface WordDraft {
	id?: string;
	word: string;
	pronunciation: string;
	linkedWordId: string;
	translations: WordTranslationDraft[];
}

export interface RelationDraft {
	id?: string;
	relatedExpressionId: string;
	relatedText: string;
	relationType: string;
	note: string;
}

export interface ExpressionFormState {
	text: string;
	kind: string;
	meaning: string;
	answer: string;
	variants: string[];
	variantInput: string;
	region: string;
	audioUrl: string;
	audioDurationSeconds: string;
	speakerName: string;
	translations: TranslationDraft[];
	examples: ExampleDraft[];
	words: WordDraft[];
	themeIds: string[];
	relations: RelationDraft[];
	originFolktaleId: string;
	originNote: string;
}

export type ExpressionStep = 1 | 2 | 3 | 4;

export const EXPRESSION_STEPS: Array<{ id: ExpressionStep; labelKey: string }> = [
	{ id: 1, labelKey: "expressionStepCore" },
	{ id: 2, labelKey: "expressionStepTranslations" },
	{ id: 3, labelKey: "expressionStepWords" },
	{ id: 4, labelKey: "expressionStepReview" },
];

export const CORE_STEP: ExpressionStep = 1;
export const TRANSLATIONS_STEP: ExpressionStep = 2;
export const WORDS_STEP: ExpressionStep = 3;
export const REVIEW_STEP: ExpressionStep = 4;

export const EMPTY_TRANSLATION: TranslationDraft = {
	language: "english",
	meaning: "",
	literalTranslation: "",
	answer: "",
};

export const EMPTY_WORD_TRANSLATION: WordTranslationDraft = {
	language: "",
	gloss: "",
};

export const EMPTY_EXAMPLE_TRANSLATION: ExampleTranslationDraft = {
	language: "",
	content: "",
};

export const EMPTY_EXAMPLE: ExampleDraft = {
	type: "situation",
	content: "",
	translations: [],
};

export const EMPTY_WORD: WordDraft = {
	word: "",
	pronunciation: "",
	linkedWordId: "",
	translations: [],
};

export const EMPTY_EXPRESSION_FORM: ExpressionFormState = {
	text: "",
	kind: "",
	meaning: "",
	answer: "",
	variants: [],
	variantInput: "",
	region: "",
	audioUrl: "",
	audioDurationSeconds: "",
	speakerName: "",
	translations: [{ ...EMPTY_TRANSLATION }],
	examples: [],
	words: [],
	themeIds: [],
	relations: [],
	originFolktaleId: "",
	originNote: "",
};

export function cleanText(value: string): string | undefined {
	const trimmed = value.trim();
	return trimmed ? trimmed : undefined;
}

/** Map an expression returned by the API into the editable form shape. */
export function formStateFromExpression(
	expression: ExpressionDetail,
): ExpressionFormState {
	const translations = (expression.translations ?? []).map((translation) => ({
		id: translation.id,
		language: translation.language ?? "english",
		meaning: translation.meaning ?? "",
		literalTranslation: translation.literalTranslation ?? "",
		answer: translation.answer ?? "",
	}));

	return {
		text: expression.text ?? "",
		kind: expression.kind ?? "",
		meaning: expression.meaning ?? "",
		answer: expression.answer ?? "",
		variants: expression.variants ?? [],
		variantInput: "",
		region: expression.region ?? "",
		audioUrl: expression.audioUrl ?? "",
		audioDurationSeconds:
			typeof expression.audioDurationSeconds === "number"
				? String(expression.audioDurationSeconds)
				: "",
		speakerName: expression.speakerName ?? "",
		translations:
			translations.length > 0
				? translations
				: [{ ...EMPTY_TRANSLATION }],
		examples: (expression.examples ?? []).map((example) => ({
			id: example.id,
			type: example.type ?? "situation",
			content: example.content ?? "",
			translations: (example.translations ?? []).map((translation) => ({
				id: translation.id,
				language: translation.language,
				content: translation.content ?? "",
			})),
		})),
		words: (expression.words ?? []).map((word) => ({
			id: word.id,
			word: word.word ?? "",
			pronunciation: word.pronunciation ?? "",
			linkedWordId: word.linkedWordId ?? "",
			translations: (word.translations ?? []).map((translation) => ({
				id: translation.id,
				language: translation.language,
				gloss: translation.gloss ?? "",
			})),
		})),
		themeIds: (expression.themes ?? [])
			.map((theme) => theme.id)
			.filter(Boolean),
		relations: (expression.relations ?? []).map((relation) => ({
			id: relation.id,
			relatedExpressionId: relation.relatedExpressionId,
			relatedText: relation.relatedExpression?.text ?? "",
			relationType: relation.relationType ?? "related",
			note: relation.note ?? "",
		})),
		originFolktaleId: expression.originFolktaleId ?? "",
		originNote: expression.originNote ?? "",
	};
}
