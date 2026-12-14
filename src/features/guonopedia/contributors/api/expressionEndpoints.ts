import { apiSlice } from "@/slice/requestSlice";
import { EXPRESSION_PAGE_SIZE } from "@/features/guonopedia/expressions/constants";
import type {
	CreateExpressionExample,
	CreateExpressionPayload,
	CreateExpressionResponse,
	CreateExpressionTranslation,
	CreateExpressionWord,
	ExpressionDetail,
	ExpressionDetailResponse,
	ExpressionListData,
	ExpressionListParams,
	ExpressionListResponse,
	UpdateExpressionCorePayload,
	UpdateExpressionExamplePayload,
	UpdateExpressionTranslationPayload,
	UpdateExpressionWordPayload,
} from "@/features/guonopedia/expressions/types";

const expressionTags = (
	expressionId: string,
): Array<{ type: "Expression"; id: string }> => [
	{ type: "Expression", id: expressionId },
	{ type: "Expression", id: "MINE" },
];

const EMPTY_LIST: ExpressionListData = {
	items: [],
	total: 0,
	totalPages: 0,
	hasNext: false,
	hasPrev: false,
	page: 1,
	limit: EXPRESSION_PAGE_SIZE,
};

function extractExpressionList(response: unknown): ExpressionListData {
	const res = response as ExpressionListResponse | undefined;
	if (res?.data && Array.isArray(res.data.items)) {
		return res.data;
	}
	return EMPTY_LIST;
}

function extractExpressionDetail(response: unknown): ExpressionDetail {
	const res = response as ExpressionDetailResponse | undefined;
	return (res?.data ?? res) as ExpressionDetail;
}

/**
 * Owner-scoped expression endpoints used by the contributor workspace.
 * The public reader has no backend endpoints yet, so every call here is
 * authenticated and limited to the signed-in contributor's own records.
 */
export const expressionEndpoints = apiSlice.injectEndpoints({
	overrideExisting: true,
	endpoints: (builder) => ({
		getMyExpressions: builder.query<ExpressionListData, ExpressionListParams>({
			query: (params = {}) => {
				const searchParams = new URLSearchParams();
				searchParams.set("page", String(params.page ?? 1));
				searchParams.set(
					"limit",
					String(params.limit ?? EXPRESSION_PAGE_SIZE),
				);
				if (params.kind) searchParams.set("kind", params.kind);
				if (params.status) searchParams.set("status", params.status);
				return { url: `/expressions/mine?${searchParams.toString()}` };
			},
			transformResponse: (response: unknown) =>
				extractExpressionList(response),
			providesTags: (result) =>
				result?.items
					? [
							...result.items.map(({ id }) => ({
								type: "Expression" as const,
								id,
							})),
							{ type: "Expression" as const, id: "MINE" },
						]
					: [{ type: "Expression" as const, id: "MINE" }],
		}),

		getMyExpression: builder.query<ExpressionDetail, string>({
			query: (expressionId) => ({ url: `/expressions/${expressionId}` }),
			transformResponse: (response: unknown) =>
				extractExpressionDetail(response),
			providesTags: (_result, _error, expressionId) => [
				{ type: "Expression", id: expressionId },
			],
		}),

		createExpression: builder.mutation<
			CreateExpressionResponse,
			CreateExpressionPayload
		>({
			query: (body) => ({
				url: "/expressions",
				method: "POST",
				body,
			}),
			invalidatesTags: [
				{ type: "Expression", id: "MINE" },
				{ type: "Contributor", id: "SCOPES" },
			],
		}),

		updateExpression: builder.mutation<
			ExpressionDetailResponse,
			{ expressionId: string; body: UpdateExpressionCorePayload }
		>({
			query: ({ expressionId, body }) => ({
				url: `/expressions/${expressionId}`,
				method: "PATCH",
				body,
			}),
			invalidatesTags: (_result, _error, { expressionId }) => [
				{ type: "Expression", id: expressionId },
				{ type: "Expression", id: "MINE" },
			],
		}),

		addExpressionTranslation: builder.mutation<
			unknown,
			{ expressionId: string; body: CreateExpressionTranslation }
		>({
			query: ({ expressionId, body }) => ({
				url: `/expressions/${expressionId}/translations`,
				method: "POST",
				body,
			}),
			invalidatesTags: (_result, _error, { expressionId }) =>
				expressionTags(expressionId),
		}),

		updateExpressionTranslation: builder.mutation<
			unknown,
			{
				expressionId: string;
				language: string;
				body: UpdateExpressionTranslationPayload;
			}
		>({
			query: ({ expressionId, language, body }) => ({
				url: `/expressions/${expressionId}/translations/${encodeURIComponent(language)}`,
				method: "PATCH",
				body,
			}),
			invalidatesTags: (_result, _error, { expressionId }) =>
				expressionTags(expressionId),
		}),

		deleteExpressionTranslation: builder.mutation<
			unknown,
			{ expressionId: string; language: string }
		>({
			query: ({ expressionId, language }) => ({
				url: `/expressions/${expressionId}/translations/${encodeURIComponent(language)}`,
				method: "DELETE",
			}),
			invalidatesTags: (_result, _error, { expressionId }) =>
				expressionTags(expressionId),
		}),

		addExpressionWord: builder.mutation<
			unknown,
			{ expressionId: string; body: CreateExpressionWord }
		>({
			query: ({ expressionId, body }) => ({
				url: `/expressions/${expressionId}/words`,
				method: "POST",
				body,
			}),
			invalidatesTags: (_result, _error, { expressionId }) =>
				expressionTags(expressionId),
		}),

		updateExpressionWord: builder.mutation<
			unknown,
			{
				expressionId: string;
				wordId: string;
				body: UpdateExpressionWordPayload;
			}
		>({
			query: ({ expressionId, wordId, body }) => ({
				url: `/expressions/${expressionId}/words/${encodeURIComponent(wordId)}`,
				method: "PATCH",
				body,
			}),
			invalidatesTags: (_result, _error, { expressionId }) =>
				expressionTags(expressionId),
		}),

		deleteExpressionWord: builder.mutation<
			unknown,
			{ expressionId: string; wordId: string }
		>({
			query: ({ expressionId, wordId }) => ({
				url: `/expressions/${expressionId}/words/${encodeURIComponent(wordId)}`,
				method: "DELETE",
			}),
			invalidatesTags: (_result, _error, { expressionId }) =>
				expressionTags(expressionId),
		}),

		addExpressionExample: builder.mutation<
			unknown,
			{ expressionId: string; body: CreateExpressionExample }
		>({
			query: ({ expressionId, body }) => ({
				url: `/expressions/${expressionId}/examples`,
				method: "POST",
				body,
			}),
			invalidatesTags: (_result, _error, { expressionId }) =>
				expressionTags(expressionId),
		}),

		updateExpressionExample: builder.mutation<
			unknown,
			{
				expressionId: string;
				exampleId: string;
				body: UpdateExpressionExamplePayload;
			}
		>({
			query: ({ expressionId, exampleId, body }) => ({
				url: `/expressions/${expressionId}/examples/${encodeURIComponent(exampleId)}`,
				method: "PATCH",
				body,
			}),
			invalidatesTags: (_result, _error, { expressionId }) =>
				expressionTags(expressionId),
		}),

		deleteExpressionExample: builder.mutation<
			unknown,
			{ expressionId: string; exampleId: string }
		>({
			query: ({ expressionId, exampleId }) => ({
				url: `/expressions/${expressionId}/examples/${encodeURIComponent(exampleId)}`,
				method: "DELETE",
			}),
			invalidatesTags: (_result, _error, { expressionId }) =>
				expressionTags(expressionId),
		}),

		submitExpression: builder.mutation<ExpressionDetailResponse, string>({
			query: (expressionId) => ({
				url: `/expressions/${expressionId}/submit`,
				method: "POST",
			}),
			invalidatesTags: (_result, _error, expressionId) => [
				{ type: "Expression", id: expressionId },
				{ type: "Expression", id: "MINE" },
				{ type: "Contributor", id: "SCOPES" },
			],
		}),

		deleteExpression: builder.mutation<{ message?: string }, string>({
			query: (expressionId) => ({
				url: `/expressions/${expressionId}`,
				method: "DELETE",
			}),
			invalidatesTags: (_result, _error, expressionId) => [
				{ type: "Expression", id: expressionId },
				{ type: "Expression", id: "MINE" },
				{ type: "Contributor", id: "SCOPES" },
			],
		}),
	}),
});

export const {
	useGetMyExpressionsQuery,
	useGetMyExpressionQuery,
	useCreateExpressionMutation,
	useUpdateExpressionMutation,
	useAddExpressionTranslationMutation,
	useUpdateExpressionTranslationMutation,
	useDeleteExpressionTranslationMutation,
	useAddExpressionWordMutation,
	useUpdateExpressionWordMutation,
	useDeleteExpressionWordMutation,
	useAddExpressionExampleMutation,
	useUpdateExpressionExampleMutation,
	useDeleteExpressionExampleMutation,
	useSubmitExpressionMutation,
	useDeleteExpressionMutation,
} = expressionEndpoints;
