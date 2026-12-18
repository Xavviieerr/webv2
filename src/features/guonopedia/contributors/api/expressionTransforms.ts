import { EXPRESSION_PAGE_SIZE } from "@/features/guonopedia/expressions/constants";
import type {
	ExpressionDetail,
	ExpressionDetailResponse,
	ExpressionListData,
	ExpressionListItem,
	ExpressionListResponse,
	ResolvedExpressionDetail,
	ResolvedExpressionDetailResponse,
} from "@/features/guonopedia/expressions/types";

export const expressionTags = (
	expressionId: string,
): Array<{ type: "Expression"; id: string }> => [
	{ type: "Expression", id: expressionId },
	{ type: "Expression", id: "MINE" },
];

export const EMPTY_EXPRESSION_LIST: ExpressionListData = {
	items: [],
	total: 0,
	totalPages: 0,
	hasNext: false,
	hasPrev: false,
	page: 1,
	limit: EXPRESSION_PAGE_SIZE,
};

export function extractExpressionList(response: unknown): ExpressionListData {
	const res = response as ExpressionListResponse | undefined;
	if (res?.data && Array.isArray(res.data.items)) {
		return res.data;
	}
	return EMPTY_EXPRESSION_LIST;
}

export function extractExpressionDetail(response: unknown): ExpressionDetail {
	const res = response as ExpressionDetailResponse | undefined;
	return (res?.data ?? res) as ExpressionDetail;
}

interface PublicExpressionListEnvelope {
	data?: {
		data?: ExpressionListItem[];
		items?: ExpressionListItem[];
		total?: number;
		totalPages?: number;
		page?: number;
		limit?: number;
		hasNext?: boolean;
		hasPrev?: boolean;
	};
	message?: string;
}

/**
 * `GET /expressions` wraps its rows in `data.data` and omits the workflow
 * fields that the owner list returns. Normalise both list shapes into one.
 */
export function extractPublicExpressionList(response: unknown): ExpressionListData {
	const envelope = response as PublicExpressionListEnvelope | undefined;
	const payload = envelope?.data;
	const rawItems = payload?.data ?? payload?.items ?? [];
	const rawLimit = Number(payload?.limit ?? 0);
	const limit = rawLimit > 0 ? rawLimit : EXPRESSION_PAGE_SIZE;
	const rawPage = Number(payload?.page ?? 0);
	// The public list omits `page` entirely; keep 0 so callers can fall back to
	// the requested query page instead of assuming page 1.
	const page = rawPage > 0 ? rawPage : 0;
	const total = Number(payload?.total ?? rawItems.length) || 0;
	const totalPages =
		Number(
			payload?.totalPages ??
				(total > 0 ? Math.ceil(total / limit) : 0),
		) || 0;

	const items = rawItems.map((item) => ({
		...item,
		status: item.status ?? "approved",
		createdAt: item.createdAt ?? "",
		updatedAt: item.updatedAt ?? item.createdAt ?? "",
	}));

	return {
		items,
		total,
		totalPages,
		page,
		limit,
		hasNext:
			typeof payload?.hasNext === "boolean"
				? payload.hasNext
				: page < totalPages,
		hasPrev:
			typeof payload?.hasPrev === "boolean"
				? payload.hasPrev
				: page > 1,
	};
}

export function extractResolvedExpression(
	response: unknown,
): ResolvedExpressionDetail {
	const res = response as ResolvedExpressionDetailResponse | undefined;
	const data = (res?.data ?? res) as ResolvedExpressionDetail;
	return {
		...data,
		status: data.status ?? "approved",
		createdAt: data.createdAt ?? "",
		updatedAt: data.updatedAt ?? data.createdAt ?? "",
	};
}
