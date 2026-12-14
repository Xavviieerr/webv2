import {
	ALL_EXPRESSION_KINDS,
	ROUTE_EXPRESSIONS,
} from "./constants";
import { EXPRESSION_KINDS, type ExpressionQuery } from "./types";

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

/** Fixed date formatter to avoid locale hydration differences. */
export function formatExpressionDate(value?: string | null): string {
	if (!value) return "";
	const date = new Date(value);
	if (Number.isNaN(date.getTime())) return "";

	const day = date.getDate();
	const month = MONTHS_SHORT[date.getMonth()];
	const year = date.getFullYear();
	return `${day} ${month} ${year}`;
}

export function isExpressionKind(value: string): boolean {
	return (EXPRESSION_KINDS as readonly string[]).includes(value);
}

export function isUuid(value: string): boolean {
	return UUID_PATTERN.test(value);
}

/**
 * Normalises raw search params into a safe contributor query. Unknown kinds
 * fall back to "all" and pages are clamped to a minimum of 1.
 */
export function normalizeExpressionQuery(
	query: Partial<{ kind: string; search: string; page: string | number }>,
): ExpressionQuery {
	const kind =
		query.kind && isExpressionKind(query.kind)
			? query.kind
			: ALL_EXPRESSION_KINDS;
	const parsedPage = Number(query.page ?? 1);
	const page =
		Number.isFinite(parsedPage) && parsedPage >= 1
			? Math.floor(parsedPage)
			: 1;

	return { kind, status: "", page };
}

/**
 * Builds a reader URL from the current search params. Passing a value of
 * `null`, `undefined`, empty or the "all" sentinel removes that param.
 */
export function buildExpressionHref(
	searchParams: { toString(): string },
	updates: Record<string, string | number | null | undefined>,
): string {
	const params = new URLSearchParams(searchParams.toString());

	for (const [key, value] of Object.entries(updates)) {
		if (
			value === null ||
			value === undefined ||
			value === "" ||
			value === ALL_EXPRESSION_KINDS
		) {
			params.delete(key);
			continue;
		}
		params.set(key, String(value));
	}

	const queryString = params.toString();
	return queryString
		? `${ROUTE_EXPRESSIONS}?${queryString}`
		: ROUTE_EXPRESSIONS;
}
