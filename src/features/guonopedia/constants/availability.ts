/**
 * Public availability switches for Guọnọpedia sections and the contributor
 * programme. Keeping these in one place lets the UI and route guards agree on
 * what is currently live.
 */
export type GuonopediaSectionKey =
	| "dictionary"
	| "names"
	| "figures"
	| "places"
	| "customs"
	| "folktales"
	| "expressions";

export const GUONOPEDIA_SECTION_AVAILABILITY: Record<
	GuonopediaSectionKey,
	boolean
> = {
	dictionary: true,
	names: true,
	figures: true,
	places: false,
	customs: false,
	folktales: false,
	expressions: false,
};

export function isGuonopediaSectionEnabled(
	section: GuonopediaSectionKey,
): boolean {
	return GUONOPEDIA_SECTION_AVAILABILITY[section];
}

/** Contributor applications, workspaces and status tracking are paused. */
export const CONTRIBUTOR_PROGRAM_ENABLED = false;
