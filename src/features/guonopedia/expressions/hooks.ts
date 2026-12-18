"use client";

import { useAppSelector } from "@/types/hooks";
import { useGetPublishedExpressionsQuery } from "@/features/guonopedia/contributors/api/expressionEndpoints";
import { EXPRESSION_PAGE_SIZE } from "./constants";
import type { ExpressionQuery } from "./types";

export function useExpressionListQuery(query: ExpressionQuery) {
	const token = useAppSelector((state) => state.auth.token);
	const result = useGetPublishedExpressionsQuery(
		{
			page: query.page,
			limit: EXPRESSION_PAGE_SIZE,
			search: query.search,
			kind: query.kind,
			theme: query.theme,
		},
		{ skip: !token },
	);

	return {
		...result,
		hasToken: Boolean(token),
	};
}
