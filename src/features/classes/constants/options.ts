export interface ClassOption {
	value: string;
	labelKey: string;
}

// Values mirror the backend DTO enums. Keep these in sync with
// `CreateClassApplicationDto` so submissions pass API validation.
export const AUDIENCE_OPTIONS: ClassOption[] = [
	{ value: "myself", labelKey: "whoMyself" },
	{ value: "my_child", labelKey: "whoChild" },
	{ value: "my_family", labelKey: "whoFamily" },
	{ value: "my_partner", labelKey: "whoPartner" },
];

export const LEVEL_OPTIONS: ClassOption[] = [
	{ value: "none", labelKey: "levelOptionNone" },
	{ value: "understand_only", labelKey: "levelOptionUnderstand" },
	{ value: "speak_a_little", labelKey: "levelOptionLittle" },
	{ value: "conversation", labelKey: "levelOptionConversation" },
	{ value: "fluency_proverbs", labelKey: "levelOptionFluent" },
];

export const GOAL_OPTIONS: ClassOption[] = [
	{ value: "speak_with_family", labelKey: "goalFamily" },
	{ value: "teach_kids", labelKey: "goalKids" },
	{ value: "prepare_wedding", labelKey: "goalWedding" },
	{ value: "reconnect_roots", labelKey: "goalRoots" },
	{ value: "work_culture", labelKey: "goalWork" },
];

export interface DialectOption {
	value: string;
	labelKey?: string;
	label?: string;
}

// Dialect names are proper nouns; only the "I don't know" option needs a
// translated label.
export const DIALECT_OPTIONS: DialectOption[] = [
	{ value: "unknown", labelKey: "dialectUnknown" },
	{ value: "ughelli", label: "Ughelli" },
	{ value: "warri", label: "Warri" },
	{ value: "uvwie", label: "Uvwie" },
	{ value: "okpe", label: "Okpe" },
	{ value: "udu", label: "Udu" },
	{ value: "agbarho", label: "Agbarho" },
	{ value: "sapele", label: "Sapele" },
	{ value: "abraka", label: "Abraka" },
	{ value: "other", labelKey: "other" },
];

export const SESSION_TIME_OPTIONS: ClassOption[] = [
	{ value: "evening_wat", labelKey: "sessionEvening" },
	{ value: "morning_wat", labelKey: "sessionMorning" },
	{ value: "afternoon_wat", labelKey: "sessionAfternoon" },
	{ value: "weekend_only", labelKey: "sessionWeekend" },
];

export const PACKAGE_OPTIONS: ClassOption[] = [
	{ value: "not_sure", labelKey: "packageNotSure" },
	{ value: "starter", labelKey: "packageStarter" },
	{ value: "standard", labelKey: "packageStandard" },
	{ value: "intensive_family", labelKey: "packageIntensive" },
];

export const PRACTICE_TIME_OPTIONS: ClassOption[] = [
	{ value: "15", labelKey: "practice15" },
	{ value: "30", labelKey: "practice30" },
	{ value: "60", labelKey: "practice60" },
];

export const COACH_STYLE_OPTIONS: ClassOption[] = [
	{ value: "interactive", labelKey: "coachStyleInteractive" },
	{ value: "structured", labelKey: "coachStyleStructured" },
	{ value: "conversational", labelKey: "coachStyleConversational" },
	{ value: "patient", labelKey: "coachStylePatient" },
];

/**
 * Pricing cards use the short package ids (`starter`, `standard`,
 * `intensive`) while the application API expects `intensive_family`.
 */
export function packageInterestFromSelection(
	packageId: string | null | undefined,
): string {
	if (!packageId) return "not_sure";
	if (packageId === "intensive") return "intensive_family";
	if (packageId === "not-sure") return "not_sure";
	return packageId;
}
