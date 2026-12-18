"use client";

import { useState } from "react";
import {
	useAddExpressionExampleMutation,
	useAddExpressionExampleTranslationMutation,
	useAddExpressionRelationMutation,
	useAddExpressionTranslationMutation,
	useAddExpressionWordMutation,
	useAddExpressionWordTranslationMutation,
	useDeleteExpressionExampleMutation,
	useDeleteExpressionRelationMutation,
	useDeleteExpressionWordMutation,
	useSetExpressionThemesMutation,
	useUpdateExpressionExampleMutation,
	useUpdateExpressionMutation,
	useUpdateExpressionWordMutation,
} from "../api/expressionEndpoints";
import type { ExpressionDetail } from "@/features/guonopedia/expressions/types";
import {
	saveExpressionDraft,
	type ExpressionSyncClient,
} from "./editorSync";
import type { ExpressionFormState } from "./types";

export {
	ExpressionEditorError,
	hasUnsupportedTranslationChanges,
} from "./editorSync";
export type { ExpressionEditorErrorCode } from "./editorSync";

export function useExpressionEditor() {
	const [isSaving, setIsSaving] = useState(false);
	const [updateExpression] = useUpdateExpressionMutation();
	const [setThemes] = useSetExpressionThemesMutation();
	const [addTranslation] = useAddExpressionTranslationMutation();
	const [addWord] = useAddExpressionWordMutation();
	const [updateWord] = useUpdateExpressionWordMutation();
	const [deleteWord] = useDeleteExpressionWordMutation();
	const [addWordTranslation] = useAddExpressionWordTranslationMutation();
	const [addExample] = useAddExpressionExampleMutation();
	const [updateExample] = useUpdateExpressionExampleMutation();
	const [deleteExample] = useDeleteExpressionExampleMutation();
	const [addExampleTranslation] =
		useAddExpressionExampleTranslationMutation();
	const [addRelation] = useAddExpressionRelationMutation();
	const [deleteRelation] = useDeleteExpressionRelationMutation();

	const save = async (
		expression: ExpressionDetail,
		state: ExpressionFormState,
	) => {
		const client: ExpressionSyncClient = {
			updateExpression: (args) => updateExpression(args).unwrap(),
			setThemes: (args) => setThemes(args).unwrap(),
			addTranslation: (args) => addTranslation(args).unwrap(),
			addWord: (args) => addWord(args).unwrap(),
			updateWord: (args) => updateWord(args).unwrap(),
			deleteWord: (args) => deleteWord(args).unwrap(),
			addWordTranslation: (args) => addWordTranslation(args).unwrap(),
			addExample: (args) => addExample(args).unwrap(),
			updateExample: (args) => updateExample(args).unwrap(),
			deleteExample: (args) => deleteExample(args).unwrap(),
			addExampleTranslation: (args) =>
				addExampleTranslation(args).unwrap(),
			addRelation: (args) => addRelation(args).unwrap(),
			deleteRelation: (args) => deleteRelation(args).unwrap(),
		};

		setIsSaving(true);
		try {
			await saveExpressionDraft(client, expression, state);
		} finally {
			setIsSaving(false);
		}
	};

	return { save, isSaving };
}
