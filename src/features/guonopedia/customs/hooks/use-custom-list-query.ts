"use client";

import { useAppSelector } from "@/types/hooks";
import { useGetPublishedCustomsQuery } from "../api";
import { CUSTOM_PAGE_SIZE } from "../constants";
import type { CustomQuery } from "../types";

export function useCustomListQuery(query: CustomQuery) {
	const token = useAppSelector((state) => state.auth.token);
	const result = useGetPublishedCustomsQuery(
		{
			page: query.page,
			limit: CUSTOM_PAGE_SIZE,
			search: query.search,
			category: query.category,
		},
		{ skip: !token },
	);

	return {
		...result,
		hasToken: Boolean(token),
	};
}
