import { ALL_FOLKTALE_TYPES, ROUTE_FOLKTALES } from "./constants";
import { FOLKTALE_TYPES, type FolktaleQuery } from "./types";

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
 * Format an ISO date for folktale cards. Using a fixed formatter keeps the
 * server and client output aligned and avoids locale hydration mismatches.
 */
export function formatFolktaleDate(value?: string | null): string {
	if (!value) return "";
	const date = new Date(value);
	if (Number.isNaN(date.getTime())) return "";

	const day = date.getDate();
	const month = MONTHS_SHORT[date.getMonth()];
	const year = date.getFullYear();
	return `${day} ${month} ${year}`;
}

export function isFolktaleType(value: string): boolean {
	return (FOLKTALE_TYPES as readonly string[]).includes(value);
}

export function isUuid(value: string): boolean {
	return UUID_PATTERN.test(value);
}

/**
 * Normalises the raw search params into a safe query. Unknown types fall back
 * to "all" and pages are clamped to a minimum of 1.
 */
export function normalizeFolktaleQuery(
	query: Partial<{ type: string; search: string; page: string | number }>,
): FolktaleQuery {
	const type =
		query.type && isFolktaleType(query.type)
			? query.type
			: ALL_FOLKTALE_TYPES;
	const search = (query.search ?? "").trim();
	const parsedPage = Number(query.page ?? 1);
	const page =
		Number.isFinite(parsedPage) && parsedPage >= 1
			? Math.floor(parsedPage)
			: 1;

	return { type, search, page };
}

/**
 * Builds a folktale list URL from the current search params. Passing a value of
 * `null`, `undefined` or an empty/all value removes that param.
 */
export function buildFolktaleHref(
	searchParams: { toString(): string },
	updates: Record<string, string | number | null | undefined>,
): string {
	const params = new URLSearchParams(searchParams.toString());

	for (const [key, value] of Object.entries(updates)) {
		if (
			value === null ||
			value === undefined ||
			value === "" ||
			value === ALL_FOLKTALE_TYPES
		) {
			params.delete(key);
			continue;
		}
		params.set(key, String(value));
	}

	const queryString = params.toString();
	return queryString ? `${ROUTE_FOLKTALES}?${queryString}` : ROUTE_FOLKTALES;
}

export function hasFolktaleAside(folktale: {
	region?: string | null;
	collectedYear?: string | null;
	moral?: string | null;
	tags?: string[];
	audioUrl?: string | null;
	narratorName?: string | null;
	narratorBio?: string | null;
	storytellerName?: string | null;
	storytellerBio?: string | null;
	sourceNote?: string | null;
	characters?: unknown[];
	glossary?: unknown[];
}): boolean {
	return (
		Boolean(folktale.region || folktale.collectedYear || folktale.moral) ||
		(folktale.tags?.length ?? 0) > 0 ||
		Boolean(
			folktale.audioUrl ||
				folktale.narratorName ||
				folktale.narratorBio ||
				folktale.storytellerName ||
				folktale.storytellerBio ||
				folktale.sourceNote,
		) ||
		(folktale.characters?.length ?? 0) > 0 ||
		(folktale.glossary?.length ?? 0) > 0
	);
}
