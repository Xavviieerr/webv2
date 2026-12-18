import {
	ALL_EXPRESSION_KINDS,
	ALL_EXPRESSION_THEMES,
	ROUTE_EXPRESSIONS,
} from "./constants";
import {
	EXPRESSION_KINDS,
	EXPRESSION_LANGUAGES,
	type ExpressionLanguage,
	type ExpressionQuery,
	type ResolvedExpressionDetail,
	type ResolvedExpressionExample,
	type ResolvedExpressionWord,
} from "./types";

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
 * Normalises raw search params into a safe reader query. Unknown kinds fall
 * back to "all" and pages are clamped to a minimum of 1.
 */
export function normalizeExpressionQuery(
	query: Partial<{
		kind: string;
		theme: string;
		search: string;
		page: string | number;
	}>,
): ExpressionQuery {
	const kind =
		query.kind && isExpressionKind(query.kind)
			? query.kind
			: ALL_EXPRESSION_KINDS;
	const theme = (query.theme ?? "").trim() || ALL_EXPRESSION_THEMES;
	const search = (query.search ?? "").trim();
	const parsedPage = Number(query.page ?? 1);
	const page =
		Number.isFinite(parsedPage) && parsedPage >= 1
			? Math.floor(parsedPage)
			: 1;

	return { kind, theme, search, page };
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
			value === ALL_EXPRESSION_KINDS ||
			value === ALL_EXPRESSION_THEMES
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

/**
 * The backend language enum ("english", "urhobo", …) is close to, but not the
 * same as, the i18n locale codes ("en", "urhobo").
 */
export function getExpressionLanguageFromLocale(
	locale: string | undefined,
): ExpressionLanguage {
	const value = (locale ?? "").toLowerCase();
	const exact = EXPRESSION_LANGUAGES.find(
		(language) => language === value || value.startsWith(`${language}-`),
	);
	if (exact) return exact;
	if (value.startsWith("ur")) return "urhobo";
	return "english";
}

/** Languages the reader can switch between for a resolved detail response. */
export function getAvailableExpressionLanguages(
	detail: Pick<ResolvedExpressionDetail, "availableLanguages" | "translations">,
): string[] {
	if (detail.availableLanguages?.length) {
		return Array.from(new Set(detail.availableLanguages.filter(Boolean)));
	}
	const fromTranslations = (detail.translations ?? [])
		.map((translation) => translation.language)
		.filter(Boolean);
	return fromTranslations.length
		? Array.from(new Set(fromTranslations))
		: ["english"];
}

/**
 * Prefers the flattened value returned for `lang`, then the matching entry in
 * the nested translation list, then the record's base meaning.
 */
export function getExpressionReaderMeaning(
	detail: ResolvedExpressionDetail,
	language: string,
): string {
	const translation = detail.translations?.find(
		(entry) => entry.language === language,
	);
	return detail.translation ?? translation?.meaning ?? detail.meaning ?? "";
}

export function getExpressionReaderLiteral(
	detail: ResolvedExpressionDetail,
	language: string,
): string {
	const translation = detail.translations?.find(
		(entry) => entry.language === language,
	);
	return detail.literalTranslation ?? translation?.literalTranslation ?? "";
}

export function getExpressionWordGloss(
	word: ResolvedExpressionWord,
	language: string,
): string {
	const translation = word.translations?.find(
		(entry) => entry.language === language,
	);
	return word.gloss ?? word.translation ?? translation?.gloss ?? "";
}

export function getExpressionExampleContent(
	example: ResolvedExpressionExample,
	language: string,
): string {
	const translation = example.translations?.find(
		(entry) => entry.language === language,
	);
	return example.translation ?? translation?.content ?? example.content ?? "";
}

/** Submit requires at least one English translation with a real meaning. */
export function hasEnglishExpressionTranslation(
	translations?: Array<{ language: string; meaning?: string | null }>,
): boolean {
	return (translations ?? []).some(
		(entry) =>
			entry.language === "english" &&
			(entry.meaning ?? "").trim().length >= 2,
	);
}
