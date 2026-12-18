import { apiSlice } from "@/slice/requestSlice";
import { EXPRESSION_PAGE_SIZE } from "@/features/guonopedia/expressions/constants";
import type {
	AddExpressionRelationPayload,
	CreateExampleTranslationPayload,
	CreateExpressionExample,
	CreateExpressionPayload,
	CreateExpressionResponse,
	CreateExpressionTranslation,
	CreateExpressionWord,
	CreateWordTranslationPayload,
	ExpressionDetail,
	ExpressionDetailResponse,
	ExpressionListData,
	ExpressionListParams,
	ExpressionStatusResponse,
	SetExpressionThemesPayload,
	UpdateExpressionCorePayload,
	UpdateExpressionExamplePayload,
	UpdateExpressionTranslationPayload,
	UpdateExpressionWordPayload,
} from "@/features/guonopedia/expressions/types";
import {
	expressionTags,
	extractExpressionDetail,
	extractExpressionList,
} from "./expressionTransforms";

/** Authenticated contributor queries and mutations for owned expressions. */
export const expressionOwnerEndpoints = apiSlice.injectEndpoints({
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
			query: (expressionId) => ({
				url: `/expressions/mine/${expressionId}`,
			}),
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

		setExpressionThemes: builder.mutation<
			unknown,
			{ expressionId: string; body: SetExpressionThemesPayload }
		>({
			query: ({ expressionId, body }) => ({
				url: `/expressions/${expressionId}/themes`,
				method: "PUT",
				body,
			}),
			invalidatesTags: (_result, _error, { expressionId }) => [
				...expressionTags(expressionId),
				{ type: "Expression", id: "THEMES" },
			],
		}),

		addExpressionWordTranslation: builder.mutation<
			unknown,
			{
				expressionId: string;
				wordId: string;
				body: CreateWordTranslationPayload;
			}
		>({
			query: ({ expressionId, wordId, body }) => ({
				url: `/expressions/${expressionId}/words/${encodeURIComponent(wordId)}/translations`,
				method: "POST",
				body,
			}),
			invalidatesTags: (_result, _error, { expressionId }) =>
				expressionTags(expressionId),
		}),

		addExpressionExampleTranslation: builder.mutation<
			unknown,
			{
				expressionId: string;
				exampleId: string;
				body: CreateExampleTranslationPayload;
			}
		>({
			query: ({ expressionId, exampleId, body }) => ({
				url: `/expressions/${expressionId}/examples/${encodeURIComponent(exampleId)}/translations`,
				method: "POST",
				body,
			}),
			invalidatesTags: (_result, _error, { expressionId }) =>
				expressionTags(expressionId),
		}),

		addExpressionRelation: builder.mutation<
			unknown,
			{ expressionId: string; body: AddExpressionRelationPayload }
		>({
			query: ({ expressionId, body }) => ({
				url: `/expressions/${expressionId}/related`,
				method: "POST",
				body,
			}),
			invalidatesTags: (_result, _error, { expressionId }) =>
				expressionTags(expressionId),
		}),

		deleteExpressionRelation: builder.mutation<
			unknown,
			{ expressionId: string; relatedId: string }
		>({
			query: ({ expressionId, relatedId }) => ({
				url: `/expressions/${expressionId}/related/${encodeURIComponent(relatedId)}`,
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

		submitExpression: builder.mutation<ExpressionStatusResponse, string>({
			query: (expressionId) => ({
				url: `/expressions/${expressionId}/submit`,
				method: "POST",
			}),
			invalidatesTags: (_result, _error, expressionId) => [
				{ type: "Expression", id: expressionId },
				{ type: "Expression", id: "MINE" },
				{ type: "Expression", id: "PUBLISHED" },
				{ type: "Contributor", id: "SCOPES" },
			],
		}),

		withdrawExpression: builder.mutation<ExpressionStatusResponse, string>({
			query: (expressionId) => ({
				url: `/expressions/${expressionId}/withdraw`,
				method: "POST",
			}),
			invalidatesTags: (_result, _error, expressionId) => [
				{ type: "Expression", id: expressionId },
				{ type: "Expression", id: "MINE" },
				{ type: "Expression", id: "PUBLISHED" },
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
				{ type: "Expression", id: "PUBLISHED" },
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
	useSetExpressionThemesMutation,
	useAddExpressionWordTranslationMutation,
	useAddExpressionExampleTranslationMutation,
	useAddExpressionRelationMutation,
	useDeleteExpressionRelationMutation,
	useAddExpressionWordMutation,
	useUpdateExpressionWordMutation,
	useDeleteExpressionWordMutation,
	useAddExpressionExampleMutation,
	useUpdateExpressionExampleMutation,
	useDeleteExpressionExampleMutation,
	useSubmitExpressionMutation,
	useWithdrawExpressionMutation,
	useDeleteExpressionMutation,
} = expressionOwnerEndpoints;
