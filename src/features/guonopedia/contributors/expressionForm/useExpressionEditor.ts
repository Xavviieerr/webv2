"use client";

import { useState } from "react";
import {
	useAddExpressionExampleMutation,
	useAddExpressionTranslationMutation,
	useAddExpressionWordMutation,
	useDeleteExpressionExampleMutation,
	useDeleteExpressionWordMutation,
	useUpdateExpressionExampleMutation,
	useUpdateExpressionMutation,
	useUpdateExpressionWordMutation,
} from "../api/expressionEndpoints";
import type {
	ExpressionDetail,
	ExpressionExample,
	ExpressionTranslation,
	ExpressionWord,
} from "@/features/guonopedia/expressions/types";
import {
	buildCoreUpdatePayload,
	buildExamplePayload,
	buildExampleUpdatePayload,
	buildTranslationPayload,
	buildWordPayload,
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
 * still be added, so the editor blocks only destructive/editing changes and
 * lets the rest of the draft save.
 */
function hasUnsupportedTranslationChanges(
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

/**
 * Persists an edited draft.
 *
 * The API splits writes across resources: top-level fields use the expression
 * PATCH, while words and examples have dedicated add/update/delete endpoints.
 * Child collections cannot be sent inside the expression PATCH. Translations
 * are handled last and only for newly added languages, because the deployed
 * translation mutation endpoint is not usable yet.
 */
export function useExpressionEditor() {
	const [isSaving, setIsSaving] = useState(false);
	const [updateExpression] = useUpdateExpressionMutation();
	const [addTranslation] = useAddExpressionTranslationMutation();
	const [addWord] = useAddExpressionWordMutation();
	const [updateWord] = useUpdateExpressionWordMutation();
	const [deleteWord] = useDeleteExpressionWordMutation();
	const [addExample] = useAddExpressionExampleMutation();
	const [updateExample] = useUpdateExpressionExampleMutation();
	const [deleteExample] = useDeleteExpressionExampleMutation();

	const syncWords = async (
		expression: ExpressionDetail,
		form: ExpressionFormState,
	) => {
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
			drafts
				.map(({ draft }) => draft.id)
				.filter((id): id is string => Boolean(id)),
		);

		for (const original of originals) {
			if (original.id && !keptIds.has(original.id)) {
				await deleteWord({
					expressionId: expression.id,
					wordId: original.id,
				}).unwrap();
			}
		}

		for (const { draft, position } of drafts) {
			if (draft.id) {
				const original = originalsById.get(draft.id);
				if (!original || !sameWord(original, draft, position)) {
					await updateWord({
						expressionId: expression.id,
						wordId: draft.id,
						body: buildWordUpdatePayload(draft, position),
					}).unwrap();
				}
				continue;
			}

			const body = buildWordPayload(draft, position);
			if (body) {
				await addWord({ expressionId: expression.id, body }).unwrap();
			}
		}
	};

	const syncExamples = async (
		expression: ExpressionDetail,
		form: ExpressionFormState,
	) => {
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
			drafts
				.map(({ draft }) => draft.id)
				.filter((id): id is string => Boolean(id)),
		);

		for (const original of originals) {
			if (original.id && !keptIds.has(original.id)) {
				await deleteExample({
					expressionId: expression.id,
					exampleId: original.id,
				}).unwrap();
			}
		}

		for (const { draft, order } of drafts) {
			if (draft.id) {
				const original = originalsById.get(draft.id);
				if (!original || !sameExample(original, draft, order)) {
					await updateExample({
						expressionId: expression.id,
						exampleId: draft.id,
						body: buildExampleUpdatePayload(draft, order),
					}).unwrap();
				}
				continue;
			}

			const body = buildExamplePayload(draft, order);
			if (body) {
				await addExample({ expressionId: expression.id, body }).unwrap();
			}
		}
	};

	const syncNewTranslations = async (
		expression: ExpressionDetail,
		form: ExpressionFormState,
	) => {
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
				await addTranslation({
					expressionId: expression.id,
					body,
				}).unwrap();
			}
		}
	};

	const save = async (
		expression: ExpressionDetail,
		state: ExpressionFormState,
	) => {
		if (hasUnsupportedTranslationChanges(expression, state)) {
			throw new ExpressionEditorError("translationsUnsupported");
		}

		setIsSaving(true);
		try {
			await updateExpression({
				expressionId: expression.id,
				body: buildCoreUpdatePayload(state),
			}).unwrap();

			try {
				await syncWords(expression, state);
				await syncExamples(expression, state);
				await syncNewTranslations(expression, state);
			} catch {
				throw new ExpressionEditorError("partialSave");
			}
		} finally {
			setIsSaving(false);
		}
	};

	return { save, isSaving };
}
