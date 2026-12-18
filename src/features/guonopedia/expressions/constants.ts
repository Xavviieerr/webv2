import type {
	ExpressionExampleType,
	ExpressionKind,
	ExpressionLanguage,
	ExpressionRelationType,
	ExpressionStatus,
} from "./types";

export const ROUTE_EXPRESSIONS = "/dashboard/expressions" as const;

export const EXPRESSION_CONTRIBUTE_PATH = "/guonopedia/contribute/expression";

export const EXPRESSION_PAGE_SIZE = 9;

export const ALL_EXPRESSION_KINDS = "all";

export const ALL_EXPRESSION_THEMES = "all";

interface LabelOption<T extends string> {
	value: T;
	labelKey: string;
}

export const EXPRESSION_KIND_OPTIONS: LabelOption<ExpressionKind>[] = [
	{ value: "proverb", labelKey: "expressionKindProverb" },
	{ value: "idiom", labelKey: "expressionKindIdiom" },
	{ value: "saying", labelKey: "expressionKindSaying" },
	{ value: "riddle", labelKey: "expressionKindRiddle" },
];

export const EXPRESSION_STATUS_OPTIONS: LabelOption<ExpressionStatus>[] = [
	{ value: "draft", labelKey: "expressionStatusDraft" },
	{ value: "pending", labelKey: "expressionStatusPending" },
	{ value: "approved", labelKey: "expressionStatusApproved" },
	{ value: "rejected", labelKey: "expressionStatusRejected" },
	{ value: "archived", labelKey: "expressionStatusArchived" },
];

export const EXPRESSION_LANGUAGE_OPTIONS: LabelOption<ExpressionLanguage>[] =
	[
		{ value: "english", labelKey: "expressionLanguageEnglish" },
		{ value: "spanish", labelKey: "expressionLanguageSpanish" },
		{ value: "french", labelKey: "expressionLanguageFrench" },
		{ value: "german", labelKey: "expressionLanguageGerman" },
		{ value: "italian", labelKey: "expressionLanguageItalian" },
		{ value: "chinese", labelKey: "expressionLanguageChinese" },
		{ value: "japanese", labelKey: "expressionLanguageJapanese" },
		{ value: "korean", labelKey: "expressionLanguageKorean" },
		{ value: "hindi", labelKey: "expressionLanguageHindi" },
		{ value: "arabic", labelKey: "expressionLanguageArabic" },
		{ value: "russian", labelKey: "expressionLanguageRussian" },
		{ value: "portuguese", labelKey: "expressionLanguagePortuguese" },
		{ value: "edo", labelKey: "expressionLanguageEdo" },
		{ value: "yoruba", labelKey: "expressionLanguageYoruba" },
		{ value: "igbo", labelKey: "expressionLanguageIgbo" },
		{ value: "hausa", labelKey: "expressionLanguageHausa" },
		{ value: "urhobo", labelKey: "expressionLanguageUrhobo" },
		{ value: "others", labelKey: "expressionLanguageOthers" },
	];

/**
 * Only these languages are offered while authoring a new expression
 * translation. The expression itself is Urhobo, so contributors translate it
 * into English (required) or Korean (optional).
 */
export const EXPRESSION_CREATION_LANGUAGE_OPTIONS: LabelOption<ExpressionLanguage>[] =
	EXPRESSION_LANGUAGE_OPTIONS.filter(
		(option) => option.value === "english" || option.value === "korean",
	);

export const EXPRESSION_EXAMPLE_TYPE_OPTIONS: LabelOption<ExpressionExampleType>[] =
	[
		{ value: "situation", labelKey: "expressionExampleTypeSituation" },
		{ value: "dialogue", labelKey: "expressionExampleTypeDialogue" },
	];

export const EXPRESSION_RELATION_TYPE_OPTIONS: LabelOption<ExpressionRelationType>[] =
	[
		{ value: "related", labelKey: "expressionRelationRelated" },
		{ value: "opposite", labelKey: "expressionRelationOpposite" },
	];

const KIND_LABEL_KEYS = new Map<string, string>(
	EXPRESSION_KIND_OPTIONS.map((option) => [option.value, option.labelKey]),
);

const STATUS_LABEL_KEYS = new Map<string, string>(
	EXPRESSION_STATUS_OPTIONS.map((option) => [option.value, option.labelKey]),
);

const LANGUAGE_LABEL_KEYS = new Map<string, string>(
	EXPRESSION_LANGUAGE_OPTIONS.map((option) => [option.value, option.labelKey]),
);

const EXAMPLE_TYPE_LABEL_KEYS = new Map<string, string>(
	EXPRESSION_EXAMPLE_TYPE_OPTIONS.map((option) => [
		option.value,
		option.labelKey,
	]),
);

const RELATION_TYPE_LABEL_KEYS = new Map<string, string>(
	EXPRESSION_RELATION_TYPE_OPTIONS.map((option) => [
		option.value,
		option.labelKey,
	]),
);

export function getExpressionKindLabelKey(kind: string | undefined): string {
	return KIND_LABEL_KEYS.get(kind ?? "") ?? "expressionKindProverb";
}

export function getExpressionStatusLabelKey(
	status: string | undefined,
): string {
	return STATUS_LABEL_KEYS.get(status ?? "") ?? "expressionStatusDraft";
}

export function getExpressionLanguageLabelKey(
	language: string | undefined,
): string {
	return LANGUAGE_LABEL_KEYS.get(language ?? "") ?? "expressionLanguageEnglish";
}

export function getExpressionExampleTypeLabelKey(
	type: string | undefined,
): string {
	return EXAMPLE_TYPE_LABEL_KEYS.get(type ?? "") ?? "expressionExampleTypeSituation";
}

export function getExpressionRelationTypeLabelKey(
	type: string | undefined,
): string {
	return RELATION_TYPE_LABEL_KEYS.get(type ?? "") ?? "expressionRelationRelated";
}

export function getExpressionStatusTone(status: string | undefined): {
	badge: string;
	dot: string;
} {
	switch (status) {
		case "approved":
			return {
				badge: "bg-[#E8FDD0] text-[#2F6B00]",
				dot: "bg-[#58CC02]",
			};
		case "pending":
			return {
				badge: "bg-[#FFF3D6] text-[#8A5A00]",
				dot: "bg-[#E8A400]",
			};
		case "rejected":
			return {
				badge: "bg-[#FDE8E8] text-[#A61B1B]",
				dot: "bg-[#E53E3E]",
			};
		case "archived":
			return {
				badge: "bg-gray-200 text-gray-700",
				dot: "bg-gray-500",
			};
		default:
			return {
				badge: "border border-[#0D4D4D]/20 bg-white text-[#0D4D4D]",
				dot: "bg-[#0D4D4D]/30",
			};
	}
}
