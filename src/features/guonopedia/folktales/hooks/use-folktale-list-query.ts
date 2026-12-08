"use client";

import { useAppSelector } from "@/types/hooks";
import { useGetPublishedFolktalesQuery } from "../api";
import { FOLKTALE_PAGE_SIZE } from "../constants";
import type { FolktaleQuery } from "../types";

export function useFolktaleListQuery(query: FolktaleQuery) {
	const token = useAppSelector((state) => state.auth.token);
	const result = useGetPublishedFolktalesQuery(
		{
			page: query.page,
			limit: FOLKTALE_PAGE_SIZE,
			search: query.search,
			type: query.type,
		},
		{ skip: !token },
	);

	return {
		...result,
		hasToken: Boolean(token),
	};
}
