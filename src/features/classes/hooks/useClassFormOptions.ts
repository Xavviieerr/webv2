"use client";

import { useMemo } from "react";
import { useTranslation } from "react-i18next";
import {
	AUDIENCE_OPTIONS,
	COACH_STYLE_OPTIONS,
	DIALECT_OPTIONS,
	GOAL_OPTIONS,
	LEVEL_OPTIONS,
	PACKAGE_OPTIONS,
	PRACTICE_TIME_OPTIONS,
	SESSION_TIME_OPTIONS,
	type ClassOption,
} from "../constants/options";

/** Translates the static class application option catalogs once per render. */
export function useClassFormOptions() {
	const { t } = useTranslation("common");

	return useMemo(() => {
		const translate = (options: ClassOption[]) =>
			options.map((option) => ({
				value: option.value,
				label: t(option.labelKey),
			}));

		return {
			audienceOptions: translate(AUDIENCE_OPTIONS),
			levelOptions: translate(LEVEL_OPTIONS),
			goalOptions: translate(GOAL_OPTIONS),
			sessionOptions: translate(SESSION_TIME_OPTIONS),
			packageOptions: translate(PACKAGE_OPTIONS),
			practiceOptions: translate(PRACTICE_TIME_OPTIONS),
			coachStyleOptions: translate(COACH_STYLE_OPTIONS),
			dialectOptions: DIALECT_OPTIONS.map((option) => ({
				value: option.value,
				label: option.labelKey
					? t(option.labelKey)
					: (option.label ?? ""),
			})),
		};
	}, [t]);
}
