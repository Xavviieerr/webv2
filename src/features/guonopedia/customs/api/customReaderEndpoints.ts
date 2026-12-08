import { apiSlice } from "@/slice/requestSlice";
import { ALL_CUSTOM_CATEGORIES, CUSTOM_PAGE_SIZE } from "../constants";
import type {
	CustomDetail,
	CustomDetailResponse,
	CustomListData,
	CustomListResponse,
} from "../types";

const EMPTY_LIST: CustomListData = {
	items: [],
	total: 0,
	totalPages: 0,
	hasNext: false,
	hasPrev: false,
	page: 1,
	limit: CUSTOM_PAGE_SIZE,
};

function extractCustomList(response: unknown): CustomListData {
	const res = response as CustomListResponse | undefined;
	if (res?.data && Array.isArray(res.data.items)) {
		return res.data;
	}
	return EMPTY_LIST;
}

function extractCustomDetail(response: unknown): CustomDetail {
	const res = response as CustomDetailResponse | undefined;
	return (res?.data ?? res) as CustomDetail;
}

export interface PublishedCustomsArgs {
	page?: number;
	limit?: number;
	search?: string;
	category?: string;
}

/**
 * Public reader queries. `status=approved` is always enforced here so the
 * browsing surface can never leak pending or rejected records.
 */
export const customReaderEndpoints = apiSlice.injectEndpoints({
	overrideExisting: true,
	endpoints: (builder) => ({
		getPublishedCustoms: builder.query<CustomListData, PublishedCustomsArgs>({
			query: ({
				page = 1,
				limit = CUSTOM_PAGE_SIZE,
				search,
				category,
			} = {}) => ({
				url: "/customs",
				params: {
					page,
					limit,
					status: "approved",
					...(category && category !== ALL_CUSTOM_CATEGORIES
						? { category }
						: {}),
					...(search?.trim() ? { search: search.trim() } : {}),
				},
			}),
			transformResponse: extractCustomList,
			providesTags: [{ type: "Custom", id: "PUBLISHED" }],
		}),

		getPublishedCustom: builder.query<CustomDetail, string>({
			query: (customId) => ({ url: `/customs/${customId}` }),
			transformResponse: extractCustomDetail,
			providesTags: (_result, _error, customId) => [
				{ type: "Custom", id: customId },
			],
		}),
	}),
});

export const { useGetPublishedCustomsQuery, useGetPublishedCustomQuery } =
	customReaderEndpoints;
