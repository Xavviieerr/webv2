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
	const res = response as FolktaleListResponse | undefined;
	if (res?.data && Array.isArray(res.data.items)) {
		return res.data;
	}
	return EMPTY_LIST;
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
