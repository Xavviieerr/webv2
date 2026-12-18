import { apiSlice } from "@/slice/requestSlice";
import { EXPRESSION_PAGE_SIZE } from "@/features/guonopedia/expressions/constants";
import type {
	ExpressionListData,
	ExpressionTheme,
	ExpressionThemeListResponse,
	PublishedExpressionListParams,
	ResolvedExpressionDetail,
} from "@/features/guonopedia/expressions/types";
import {
	extractPublicExpressionList,
	extractResolvedExpression,
} from "./expressionTransforms";

/** Unauthenticated/reader queries that expose only published expressions. */
export const expressionReaderEndpoints = apiSlice.injectEndpoints({
	overrideExisting: true,
	endpoints: (builder) => ({
		getPublishedExpressions: builder.query<
			ExpressionListData,
			PublishedExpressionListParams
		>({
			query: ({
				page = 1,
				limit = EXPRESSION_PAGE_SIZE,
				search,
				kind,
				language,
				region,
				theme,
			} = {}) => ({
				url: "/expressions",
				params: {
					page,
					limit,
					...(search?.trim() ? { search: search.trim() } : {}),
					...(kind && kind !== "all" ? { kind } : {}),
					...(language ? { language } : {}),
					...(region ? { region } : {}),
					...(theme && theme !== "all" ? { theme } : {}),
				},
			}),
			transformResponse: extractPublicExpressionList,
			providesTags: (result) => [
				{ type: "Expression" as const, id: "PUBLISHED" },
				...(result?.items ?? []).map(({ id }) => ({
					type: "Expression" as const,
					id,
				})),
			],
		}),

		getPublishedExpression: builder.query<
			ResolvedExpressionDetail,
			{ expressionId: string; lang?: string }
		>({
			query: ({ expressionId, lang }) => ({
				url: `/expressions/${expressionId}`,
				params: lang ? { lang } : undefined,
			}),
			transformResponse: extractResolvedExpression,
			providesTags: (_result, _error, { expressionId }) => [
				{ type: "Expression", id: expressionId },
				{ type: "Expression", id: "PUBLISHED" },
			],
		}),

		getExpressionThemes: builder.query<ExpressionTheme[], string | undefined>({
			query: (lang) => ({
				url: "/expressions/themes",
				params: lang ? { lang } : undefined,
			}),
			transformResponse: (response: unknown) => {
				const res = response as ExpressionThemeListResponse | undefined;
				return Array.isArray(res?.data) ? res.data : [];
			},
			providesTags: [{ type: "Expression", id: "THEMES" }],
		}),
	}),
});

export const {
	useGetPublishedExpressionsQuery,
	useGetPublishedExpressionQuery,
	useGetExpressionThemesQuery,
} = expressionReaderEndpoints;
