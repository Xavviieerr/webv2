import {
	ALL_CUSTOM_CATEGORIES,
	CUSTOM_CATEGORY_OPTIONS,
	ROUTE_CUSTOMS,
} from "./constants";
import { CUSTOM_CATEGORIES, type CustomQuery } from "./types";

const MONTHS_SHORT = [
	"Jan",
	"Feb",
	"Mar",
	"Apr",
	"May",
	"Jun",
	"Jul",
	"Aug",
	"Sep",
	"Oct",
	"Nov",
	"Dec",
];

const UUID_PATTERN =
	/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

/**
 * Format an ISO date for custom cards. Using a fixed formatter keeps the server
 * and client output aligned and avoids locale hydration mismatches.
 */
export function formatCustomDate(value?: string | null): string {
	if (!value) return "";
	const date = new Date(value);
	if (Number.isNaN(date.getTime())) return "";

	const day = date.getDate();
	const month = MONTHS_SHORT[date.getMonth()];
	const year = date.getFullYear();
	return `${day} ${month} ${year}`;
}

export function isCustomCategory(value: string): boolean {
	return (CUSTOM_CATEGORIES as readonly string[]).includes(value);
}

export function isCustomCategoryOption(value: string): boolean {
	return CUSTOM_CATEGORY_OPTIONS.some((option) => option.value === value);
}

export function isUuid(value: string): boolean {
	return UUID_PATTERN.test(value);
}

/**
 * Normalises the raw search params into a safe query. Unknown categories fall
 * back to "all" and pages are clamped to a minimum of 1.
 */
export function normalizeCustomQuery(
	query: Partial<{ category: string; search: string; page: string | number }>,
): CustomQuery {
	const category =
		query.category && isCustomCategoryOption(query.category)
			? query.category
			: ALL_CUSTOM_CATEGORIES;
	const search = (query.search ?? "").trim();
	const parsedPage = Number(query.page ?? 1);
	const page =
		Number.isFinite(parsedPage) && parsedPage >= 1
			? Math.floor(parsedPage)
			: 1;

	return { category, search, page };
}

/**
 * Builds a custom list URL from the current search params. Passing a value of
 * `null`, `undefined` or an empty/all value removes that param.
 */
export function buildCustomHref(
	searchParams: { toString(): string },
	updates: Record<string, string | number | null | undefined>,
): string {
	const params = new URLSearchParams(searchParams.toString());

	for (const [key, value] of Object.entries(updates)) {
		if (
			value === null ||
			value === undefined ||
			value === "" ||
			value === ALL_CUSTOM_CATEGORIES
		) {
			params.delete(key);
			continue;
		}
		params.set(key, String(value));
	}

	const queryString = params.toString();
	return queryString ? `${ROUTE_CUSTOMS}?${queryString}` : ROUTE_CUSTOMS;
}

export function hasCustomAside(custom: {
	category?: string | null;
	subCategory?: string | null;
	region?: string | null;
	season?: string | null;
	period?: string | null;
	historicalOrigin?: string | null;
	modernAdaptation?: string | null;
	isStillPracticed?: boolean | null;
	tags?: string[];
}): boolean {
	return (
		Boolean(
			custom.category ||
				custom.subCategory ||
				custom.region ||
				custom.season ||
				custom.period ||
				custom.historicalOrigin ||
				custom.modernAdaptation ||
				custom.isStillPracticed != null,
		) || (custom.tags?.length ?? 0) > 0
	);
}
