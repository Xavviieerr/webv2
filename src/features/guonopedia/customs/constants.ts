import type { CustomCategory } from "./types";

export const ROUTE_CUSTOMS = "/dashboard/customs" as const;

export const CUSTOM_PAGE_SIZE = 9;

export const ALL_CUSTOM_CATEGORIES = "all";

interface LabelOption<T extends string> {
	value: T;
	labelKey: string;
}

export const CUSTOM_CATEGORY_OPTIONS: LabelOption<CustomCategory>[] = [
	{
		value: "ceremonies_and_rites",
		labelKey: "customCategoryCeremoniesAndRites",
	},
	{
		value: "festivals_and_celebrations",
		labelKey: "customCategoryFestivalsAndCelebrations",
	},
	{
		value: "food_and_cuisine",
		labelKey: "customCategoryFoodAndCuisine",
	},
	{
		value: "clothing_and_attire",
		labelKey: "customCategoryClothingAndAttire",
	},
	{
		value: "language_and_proverbs",
		labelKey: "customCategoryLanguageAndProverbs",
	},
	{
		value: "arts_and_crafts",
		labelKey: "customCategoryArtsAndCrafts",
	},
	{
		value: "beliefs_and_spirituality",
		labelKey: "customCategoryBeliefsAndSpirituality",
	},
	{
		value: "social_norms_and_etiquette",
		labelKey: "customCategorySocialNormsAndEtiquette",
	},
];

const CUSTOM_CATEGORY_LABEL_KEYS = new Map<string, string>(
	CUSTOM_CATEGORY_OPTIONS.map((option) => [option.value, option.labelKey]),
);

export function getCustomCategoryLabelKey(
	category: string | null | undefined,
): string {
	return CUSTOM_CATEGORY_LABEL_KEYS.get(category ?? "") ?? "category";
}
