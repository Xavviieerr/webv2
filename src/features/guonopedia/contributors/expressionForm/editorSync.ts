import type {
	AddExpressionRelationPayload,
	CreateExampleTranslationPayload,
	CreateExpressionExample,
	CreateExpressionTranslation,
	CreateExpressionWord,
	CreateWordTranslationPayload,
	ExpressionDetail,
	ExpressionExample,
	ExpressionTranslation,
	ExpressionWord,
	SetExpressionThemesPayload,
	UpdateExpressionCorePayload,
	UpdateExpressionExamplePayload,
	UpdateExpressionWordPayload,
} from "@/features/guonopedia/expressions/types";
import {
	buildCoreUpdatePayload,
	buildExamplePayload,
	buildExampleTranslationPayload,
	buildExampleUpdatePayload,
	buildRelationPayload,
	buildTranslationPayload,
	buildWordPayload,
	buildWordTranslationPayload,
	buildWordUpdatePayload,
} from "./payload";
import type {
	ExampleDraft,
	ExpressionFormState,
	TranslationDraft,
	WordDraft,
} from "./types";

export type ExpressionEditorErrorCode =
	| "translationsUnsupported"
	| "partialSave";

/**
 * The editor distinguishes between a failure before anything was written and
 * a failure while syncing child records after the core PATCH succeeded.
 */
export class ExpressionEditorError extends Error {
	constructor(readonly code: ExpressionEditorErrorCode) {
		super(code);
		this.name = "ExpressionEditorError";
	}
}

const normalized = (value?: string | null) => (value ?? "").trim();

function sameTranslation(
	original: ExpressionTranslation,
	draft: TranslationDraft,
): boolean {
	return (
		normalized(original.meaning) === normalized(draft.meaning) &&
		normalized(original.literalTranslation) ===
			normalized(draft.literalTranslation) &&
		normalized(original.answer) === normalized(draft.answer)
	);
}

/**
 * `PATCH /expressions/{id}/translations/{language}` is documented but the
 * deployed API rejects every call with `property language should not exist`.
 * Until that is fixed, existing translations are immutable. New languages can
 * still be added, so the editor blocks only destructive/editing changes.
 */
export function hasUnsupportedTranslationChanges(
	expression: ExpressionDetail,
	form: ExpressionFormState,
): boolean {
	const originals = expression.translations ?? [];
	const drafts = form.translations.filter(
		(entry) => entry.language.trim() && entry.meaning.trim(),
	);
	const draftsByLanguage = new Map(
		drafts.map((entry) => [entry.language, entry]),
	);

	return originals.some((original) => {
		const draft = draftsByLanguage.get(original.language);
		if (!draft) return true;
		return !sameTranslation(original, draft);
	});
}

function sameWord(
	original: ExpressionWord,
	draft: WordDraft,
	position: number,
): boolean {
	return (
		normalized(original.word) === normalized(draft.word) &&
		Number(original.position ?? 0) === position &&
		normalized(original.pronunciation) ===
			normalized(draft.pronunciation) &&
		normalized(original.linkedWordId) === normalized(draft.linkedWordId)
	);
}

function sameExample(
	original: ExpressionExample,
	draft: ExampleDraft,
	order: number,
): boolean {
	return (
		normalized(original.type) === normalized(draft.type) &&
		normalized(original.content) === normalized(draft.content) &&
		Number(original.order ?? 0) === order
	);
}

function unique(values: string[]): string[] {
	return Array.from(new Set(values.filter(Boolean)));
}

function sameStringSet(left: string[], right: string[]): boolean {
	if (left.length !== right.length) return false;
	const rightSet = new Set(right);
	return left.every((value) => rightSet.has(value));
}

export interface ExpressionSyncClient {
	updateExpression(args: {
		expressionId: string;
		body: UpdateExpressionCorePayload;
	}): Promise<unknown>;
	setThemes(args: {
		expressionId: string;
		body: SetExpressionThemesPayload;
	}): Promise<unknown>;
	addTranslation(args: {
		expressionId: string;
		body: CreateExpressionTranslation;
	}): Promise<unknown>;
	addWord(args: {
		expressionId: string;
		body: CreateExpressionWord;
	}): Promise<unknown>;
	updateWord(args: {
		expressionId: string;
		wordId: string;
		body: UpdateExpressionWordPayload;
	}): Promise<unknown>;
	deleteWord(args: { expressionId: string; wordId: string }): Promise<unknown>;
	addWordTranslation(args: {
		expressionId: string;
		wordId: string;
		body: CreateWordTranslationPayload;
	}): Promise<unknown>;
	addExample(args: {
		expressionId: string;
		body: CreateExpressionExample;
	}): Promise<unknown>;
	updateExample(args: {
		expressionId: string;
		exampleId: string;
		body: UpdateExpressionExamplePayload;
	}): Promise<unknown>;
	deleteExample(args: {
		expressionId: string;
		exampleId: string;
	}): Promise<unknown>;
	addExampleTranslation(args: {
		expressionId: string;
		exampleId: string;
		body: CreateExampleTranslationPayload;
	}): Promise<unknown>;
	addRelation(args: {
		expressionId: string;
		body: AddExpressionRelationPayload;
	}): Promise<unknown>;
	deleteRelation(args: {
		expressionId: string;
		relatedId: string;
	}): Promise<unknown>;
}

async function syncThemes(
	client: ExpressionSyncClient,
	expression: ExpressionDetail,
	form: ExpressionFormState,
) {
	const originalIds = unique(
		(expression.themes ?? []).map((theme) => theme.id),
	);
	const nextIds = unique(form.themeIds);
	if (sameStringSet(originalIds, nextIds)) return;

	await client.setThemes({
		expressionId: expression.id,
		body: { themeIds: nextIds },
	});
}

async function syncWords(
	client: ExpressionSyncClient,
	expression: ExpressionDetail,
	form: ExpressionFormState,
) {
	const originals = expression.words ?? [];
	const drafts = form.words
		.map((draft, index) => ({ draft, position: index + 1 }))
		.filter(({ draft }) => draft.word.trim());

	const originalsById = new Map(
		originals
			.filter((word): word is ExpressionWord & { id: string } =>
				Boolean(word.id),
			)
			.map((word) => [word.id, word]),
	);
	const keptIds = new Set(
		drafts.map(({ draft }) => draft.id).filter((id): id is string => Boolean(id)),
	);

	for (const original of originals) {
		if (original.id && !keptIds.has(original.id)) {
			await client.deleteWord({
				expressionId: expression.id,
				wordId: original.id,
			});
		}
	}

	for (const { draft, position } of drafts) {
		if (draft.id) {
			const original = originalsById.get(draft.id);
			if (!original || !sameWord(original, draft, position)) {
				await client.updateWord({
					expressionId: expression.id,
					wordId: draft.id,
					body: buildWordUpdatePayload(draft, position),
				});
			}
			continue;
		}

		const body = buildWordPayload(draft, position);
		if (body) {
			await client.addWord({ expressionId: expression.id, body });
		}
	}
}

async function syncWordTranslations(
	client: ExpressionSyncClient,
	expression: ExpressionDetail,
	form: ExpressionFormState,
) {
	const originalsById = new Map(
		(expression.words ?? [])
			.filter((word): word is ExpressionWord & { id: string } =>
				Boolean(word.id),
			)
			.map((word) => [word.id, word]),
	);

	for (const draft of form.words) {
		if (!draft.id) continue;
		const existingLanguages = new Set(
			(originalsById.get(draft.id)?.translations ?? []).map(
				(translation) => translation.language,
			),
		);

		for (const translation of draft.translations) {
			if (
				translation.id ||
				existingLanguages.has(translation.language)
			) {
				continue;
			}
			const body = buildWordTranslationPayload(translation);
			if (body) {
				await client.addWordTranslation({
					expressionId: expression.id,
					wordId: draft.id,
					body,
				});
			}
		}
	}
}

async function syncExamples(
	client: ExpressionSyncClient,
	expression: ExpressionDetail,
	form: ExpressionFormState,
) {
	const originals = expression.examples ?? [];
	const drafts = form.examples
		.map((draft, index) => ({ draft, order: index + 1 }))
		.filter(({ draft }) => draft.content.trim());

	const originalsById = new Map(
		originals
			.filter((example): example is ExpressionExample & { id: string } =>
				Boolean(example.id),
			)
			.map((example) => [example.id, example]),
	);
	const keptIds = new Set(
		drafts.map(({ draft }) => draft.id).filter((id): id is string => Boolean(id)),
	);

	for (const original of originals) {
		if (original.id && !keptIds.has(original.id)) {
			await client.deleteExample({
				expressionId: expression.id,
				exampleId: original.id,
			});
		}
	}

	for (const { draft, order } of drafts) {
		if (draft.id) {
			const original = originalsById.get(draft.id);
			if (!original || !sameExample(original, draft, order)) {
				await client.updateExample({
					expressionId: expression.id,
					exampleId: draft.id,
					body: buildExampleUpdatePayload(draft, order),
				});
			}
			continue;
		}

		const body = buildExamplePayload(draft, order);
		if (body) {
			await client.addExample({ expressionId: expression.id, body });
		}
	}
}

async function syncExampleTranslations(
	client: ExpressionSyncClient,
	expression: ExpressionDetail,
	form: ExpressionFormState,
) {
	const originalsById = new Map(
		(expression.examples ?? [])
			.filter((example): example is ExpressionExample & { id: string } =>
				Boolean(example.id),
			)
			.map((example) => [example.id, example]),
	);

	for (const draft of form.examples) {
		if (!draft.id) continue;
		const existingLanguages = new Set(
			(originalsById.get(draft.id)?.translations ?? []).map(
				(translation) => translation.language,
			),
		);

		for (const translation of draft.translations) {
			if (
				translation.id ||
				existingLanguages.has(translation.language)
			) {
				continue;
			}
			const body = buildExampleTranslationPayload(translation);
			if (body) {
				await client.addExampleTranslation({
					expressionId: expression.id,
					exampleId: draft.id,
					body,
				});
			}
		}
	}
}

async function syncNewTranslations(
	client: ExpressionSyncClient,
	expression: ExpressionDetail,
	form: ExpressionFormState,
) {
	const existingLanguages = new Set(
		(expression.translations ?? []).map((entry) => entry.language),
	);
	const isRiddle = form.kind === "riddle";

	for (const draft of form.translations) {
		if (draft.id || existingLanguages.has(draft.language)) continue;
		const body = buildTranslationPayload(
			isRiddle ? draft : { ...draft, answer: "" },
		);
		if (body) {
			await client.addTranslation({
				expressionId: expression.id,
				body,
			});
		}
	}
}

async function syncRelations(
	client: ExpressionSyncClient,
	expression: ExpressionDetail,
	form: ExpressionFormState,
) {
	const originals = expression.relations ?? [];
	const keptTargets = new Set(
		form.relations.map((relation) => relation.relatedExpressionId),
	);
	const originalTargets = new Set(
		originals.map((relation) => relation.relatedExpressionId),
	);

	const removedTargets = new Set<string>();
	for (const original of originals) {
		if (keptTargets.has(original.relatedExpressionId)) continue;
		removedTargets.add(original.relatedExpressionId);
		await client.deleteRelation({
			expressionId: expression.id,
			relatedId: original.relatedExpressionId,
		});
	}

	for (const draft of form.relations) {
		const target = draft.relatedExpressionId.trim();
		if (!target || draft.id) continue;
		if (originalTargets.has(target) && !removedTargets.has(target)) {
			continue;
		}
		await client.addRelation({
			expressionId: expression.id,
			body: buildRelationPayload(draft),
		});
	}
}

/**
 * Persists an edited draft.
 *
 * The API splits writes across resources: top-level fields use the expression
 * PATCH, themes use a PUT on their own resource, words and examples have
 * dedicated add/update/delete endpoints, and relations are created/removed
 * individually. Translations are handled last and only for newly added
 * languages, because the deployed translation mutation endpoints are not
 * usable yet.
 */
export async function saveExpressionDraft(
	client: ExpressionSyncClient,
	expression: ExpressionDetail,
	form: ExpressionFormState,
) {
	if (hasUnsupportedTranslationChanges(expression, form)) {
		throw new ExpressionEditorError("translationsUnsupported");
	}

	await client.updateExpression({
		expressionId: expression.id,
		body: buildCoreUpdatePayload(form),
	});

	try {
		await syncThemes(client, expression, form);
		await syncWords(client, expression, form);
		await syncWordTranslations(client, expression, form);
		await syncExamples(client, expression, form);
		await syncExampleTranslations(client, expression, form);
		await syncNewTranslations(client, expression, form);
		await syncRelations(client, expression, form);
	} catch {
		throw new ExpressionEditorError("partialSave");
	}
}
