"use client";

import { useTranslation } from "react-i18next";
import { IconTrash } from "@tabler/icons-react";
import {
	getExpressionLanguageLabelKey,
} from "@/features/guonopedia/expressions/constants";
import { ExpressionSelect, inputClassName } from "./fields";
import type { ExpressionSelectOption } from "./fields";
import type { WordTranslationDraft } from "../../expressionForm/types";

interface WordTranslationEditorProps {
	fieldKey: string;
	translation: WordTranslationDraft;
	languageOptions: ExpressionSelectOption[];
	languageError?: string;
	glossError?: string;
	onChange: (patch: Partial<WordTranslationDraft>) => void;
	onRemove: () => void;
}

/** Editable translation row for a single word. */
export function WordTranslationEditor({
	fieldKey,
	translation,
	languageOptions,
	languageError,
	glossError,
	onChange,
	onRemove,
}: WordTranslationEditorProps) {
	const { t } = useTranslation("common");
	const translationLabel = translation.language
		? t(getExpressionLanguageLabelKey(translation.language))
		: t("expressionSelectedLanguage");
	const error = languageError || glossError;

	return (
		<div className="flex flex-col gap-2 rounded-2xl border border-primary/10 bg-[#F2FEFF] p-3">
			<div className="grid grid-cols-1 gap-2 sm:grid-cols-[minmax(0,0.9fr)_auto]">
				<ExpressionSelect
					id={`${fieldKey}-language`}
					value={translation.language}
					placeholder={t("expressionLanguageLabel")}
					options={languageOptions}
					onChange={(value) => onChange({ language: value })}
					hasError={Boolean(languageError)}
				/>
				<button
					type="button"
					onClick={onRemove}
					aria-label={t("removeLabel")}
					className="inline-flex items-center justify-center rounded-2xl border border-red-200 bg-red-50 px-3 text-red-600 transition-colors hover:bg-red-100"
				>
					<IconTrash className="h-4 w-4" />
				</button>
			</div>
			<input
				id={`${fieldKey}-gloss`}
				value={translation.gloss}
				onChange={(event) => onChange({ gloss: event.target.value })}
				placeholder={t("expressionWordGlossIn", {
					language: translationLabel,
				})}
				className={inputClassName(Boolean(glossError))}
			/>
			{error && (
				<p className="text-xs font-medium text-red-600">{t(error)}</p>
			)}
		</div>
	);
}
