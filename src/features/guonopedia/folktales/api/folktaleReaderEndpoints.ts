import { apiSlice } from "@/slice/requestSlice";
import { FOLKTALE_PAGE_SIZE, ALL_FOLKTALE_TYPES } from "../constants";
import type {
	FolktaleDetail,
	FolktaleDetailResponse,
	FolktaleListData,
	FolktaleListResponse,
} from "../types";

const EMPTY_LIST: FolktaleListData = {
	items: [],
	total: 0,
	totalPages: 0,
	hasNext: false,
	hasPrev: false,
	page: 1,
	limit: FOLKTALE_PAGE_SIZE,
};

function extractFolktaleList(response: unknown): FolktaleListData {
	const res = response as
		| (FolktaleListResponse & {
				meta?: Record<string, unknown>;
				pagination?: Record<string, unknown>;
		  })
		| undefined;
	const container = res?.data as
		| (FolktaleListData & { data?: unknown })
		| undefined;

	// The API has returned more than one list envelope over time:
	// `{ data: { items } }`, `{ data: { data } }`, and a bare array.
	const rows = Array.isArray(container?.items)
		? container.items
		: Array.isArray(container?.data)
			? (container.data as FolktaleListData["items"])
			: Array.isArray(container)
				? (container as unknown as FolktaleListData["items"])
				: null;

	if (!rows) return EMPTY_LIST;

	const data = container as FolktaleListData;
	const meta = (res?.meta ?? res?.pagination ?? {}) as Record<string, unknown>;
	const readNumber = (...values: unknown[]): number | undefined => {
		for (const value of values) {
			if (typeof value === "number" && Number.isFinite(value)) {
				return value;
			}
		}
		return undefined;
	};

	const limit =
		readNumber(data.limit, meta.limit, rows.length) ?? FOLKTALE_PAGE_SIZE;
	const total = readNumber(data.total, meta.total, rows.length) ?? 0;
	const page = readNumber(data.page, meta.page) ?? 1;
	const totalPages =
		readNumber(data.totalPages, meta.totalPages) ??
		(limit > 0 ? Math.max(1, Math.ceil(total / limit)) : 1);

	return {
		items: rows,
		total,
		totalPages,
		hasNext:
			typeof data.hasNext === "boolean"
				? data.hasNext
				: page < totalPages,
		hasPrev:
			typeof data.hasPrev === "boolean"
				? data.hasPrev
				: page > 1,
		page,
		limit,
	};
}

function extractFolktaleDetail(response: unknown): FolktaleDetail {
	const res = response as FolktaleDetailResponse | undefined;
	return (res?.data ?? res) as FolktaleDetail;
}

export interface PublishedFolktalesArgs {
	page?: number;
	limit?: number;
	search?: string;
	type?: string;
}

/**
 * Public reader queries. `status=approved` is always enforced here so the
 * browsing surface can never leak drafts or rejected records.
 */
export const folktaleReaderEndpoints = apiSlice.injectEndpoints({
	overrideExisting: true,
	endpoints: (builder) => ({
		getPublishedFolktales: builder.query<
			FolktaleListData,
			PublishedFolktalesArgs
		>({
			query: ({
				page = 1,
				limit = FOLKTALE_PAGE_SIZE,
				search,
				type,
			} = {}) => ({
				url: "/folktales",
				params: {
					page,
					limit,
					status: "approved",
					...(type && type !== ALL_FOLKTALE_TYPES ? { type } : {}),
					...(search?.trim() ? { search: search.trim() } : {}),
				},
			}),
			transformResponse: extractFolktaleList,
			providesTags: [{ type: "Folktale", id: "PUBLISHED" }],
		}),

		getPublishedFolktale: builder.query<FolktaleDetail, string>({
			query: (folktaleId) => ({ url: `/folktales/${folktaleId}` }),
			transformResponse: extractFolktaleDetail,
			providesTags: (_result, _error, folktaleId) => [
				{ type: "Folktale", id: folktaleId },
			],
		}),
	}),
});

export const {
	useGetPublishedFolktalesQuery,
	useGetPublishedFolktaleQuery,
} = folktaleReaderEndpoints;
