export const EXPRESSION_KINDS = [
	"proverb",
	"idiom",
	"saying",
	"riddle",
] as const;

export type ExpressionKind = (typeof EXPRESSION_KINDS)[number];

export const EXPRESSION_STATUSES = [
	"draft",
	"pending",
	"approved",
	"rejected",
	"archived",
] as const;

export type ExpressionStatus = (typeof EXPRESSION_STATUSES)[number];

/**
 * Languages accepted by the backend translation validator. Keep this list in
 * sync with the API: it is enforced server-side and any extra value is rejected.
 */
export const EXPRESSION_LANGUAGES = [
	"english",
	"spanish",
	"french",
	"german",
	"italian",
	"chinese",
	"japanese",
	"korean",
	"hindi",
	"arabic",
	"russian",
	"portuguese",
	"edo",
	"yoruba",
	"igbo",
	"hausa",
	"urhobo",
	"others",
] as const;

export type ExpressionLanguage = (typeof EXPRESSION_LANGUAGES)[number];

export const EXPRESSION_EXAMPLE_TYPES = ["situation", "dialogue"] as const;

export type ExpressionExampleType = (typeof EXPRESSION_EXAMPLE_TYPES)[number];

export const EXPRESSION_RELATION_TYPES = ["related", "opposite"] as const;

export type ExpressionRelationType = (typeof EXPRESSION_RELATION_TYPES)[number];

export interface ExpressionSubmitter {
	id: string;
	username?: string | null;
	firstName?: string | null;
	lastName?: string | null;
	email?: string | null;
}

export interface ExpressionTheme {
	id: string;
	name?: string;
	slug?: string | null;
	isActive?: boolean | null;
	description?: string | null;
	createdAt?: string;
	updatedAt?: string;
}

export interface ExpressionTranslation {
	id?: string;
	expressionId?: string;
	language: ExpressionLanguage | string;
	meaning: string;
	literalTranslation?: string | null;
	answer?: string | null;
	createdBy?: string | null;
	createdAt?: string;
	updatedAt?: string;
}

export interface ExpressionWord {
	id?: string;
	expressionId?: string;
	position: number;
	word: string;
	pronunciation?: string | null;
	linkedWordId?: string | null;
	translations?: unknown[];
	createdAt?: string;
}

export interface ExpressionExample {
	id?: string;
	expressionId?: string;
	type: ExpressionExampleType | string;
	content: string;
	order?: number;
	createdAt?: string;
	updatedAt?: string;
}

export interface ExpressionRelation {
	id?: string;
	relationType: ExpressionRelationType | string;
	relatedExpressionId: string;
	relatedExpression?: ExpressionListItem | null;
	createdAt?: string;
}

export interface ExpressionListItem {
	id: string;
	text: string;
	kind: ExpressionKind | string;
	audioUrl?: string | null;
	status: ExpressionStatus | string;
	rejectionReason?: string | null;
	createdAt: string;
	updatedAt: string;
}

export interface ExpressionListData {
	items: ExpressionListItem[];
	total: number;
	totalPages: number;
	hasNext: boolean;
	hasPrev: boolean;
	page: number;
	limit: number;
}

export interface ExpressionListResponse {
	data: ExpressionListData;
	message?: string;
}

export interface ExpressionListParams {
	page?: number;
	limit?: number;
	kind?: string;
	status?: string;
}

export interface ExpressionDetail
	extends Omit<ExpressionListItem, "status" | "rejectionReason"> {
	textNormalized?: string;
	meaning?: string | null;
	answer?: string | null;
	variants?: string[];
	region?: string | null;
	audioDurationSeconds?: number | null;
	speakerName?: string | null;
	originFolktaleId?: string | null;
	originNote?: string | null;
	themes?: ExpressionTheme[];
	translations?: ExpressionTranslation[];
	words?: ExpressionWord[];
	examples?: ExpressionExample[];
	relations?: ExpressionRelation[];
	viewCount?: number | null;
	playCount?: number | null;
	status: ExpressionStatus | string;
	rejectionReason?: string | null;
	submittedBy?: ExpressionSubmitter | string | null;
	submittedById?: string | null;
	approvedBy?: ExpressionSubmitter | string | null;
	approvedAt?: string | null;
	rejectedBy?: ExpressionSubmitter | string | null;
	rowVersion?: number;
	deletedAt?: string | null;
}

export interface ExpressionDetailResponse {
	data: ExpressionDetail;
	message?: string;
}

export interface CreateExpressionTranslation {
	language: ExpressionLanguage | string;
	meaning: string;
	literalTranslation?: string;
	answer?: string;
}

export interface CreateExpressionWord {
	word: string;
	position: number;
	pronunciation?: string;
	linkedWordId?: string;
}

export interface CreateExpressionExample {
	type: ExpressionExampleType;
	content: string;
	order?: number;
}

export interface CreateExpressionPayload {
	text: string;
	kind: ExpressionKind;
	meaning?: string;
	answer?: string | null;
	variants?: string[];
	region?: string;
	audioUrl?: string;
	audioDurationSeconds?: number;
	speakerName?: string;
	originFolktaleId?: string;
	originNote?: string;
	themeIds?: string[];
	translations?: CreateExpressionTranslation[];
	words?: CreateExpressionWord[];
	examples?: CreateExpressionExample[];
}

export interface CreateExpressionResponse {
	data: ExpressionDetail;
	message: string;
}

/**
 * PATCH `/expressions/{id}` only accepts top-level fields. Child collections
 * (translations, words, examples) live behind their own sub-resources and are
 * rejected when sent inside this payload.
 */
export interface UpdateExpressionCorePayload {
	text?: string;
	kind?: ExpressionKind;
	meaning?: string | null;
	answer?: string | null;
	variants?: string[];
	region?: string | null;
	originFolktaleId?: string | null;
	originNote?: string | null;
}

export interface UpdateExpressionWordPayload {
	word?: string;
	position?: number;
	pronunciation?: string | null;
	linkedWordId?: string | null;
}

export interface UpdateExpressionExamplePayload {
	type?: ExpressionExampleType;
	content?: string;
	order?: number;
}

export interface UpdateExpressionTranslationPayload {
	meaning?: string;
	literalTranslation?: string | null;
	answer?: string | null;
}

/** Normalised query used by the contributor workspace filters. */
export interface ExpressionQuery {
	kind: string;
	status: string;
	page: number;
}
