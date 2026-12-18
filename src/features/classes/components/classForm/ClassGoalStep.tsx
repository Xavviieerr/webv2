"use client";

import { useTranslation } from "react-i18next";
import type { SelectOption } from "../ClassFormFields";
import { CheckboxGroup, SelectField } from "../ClassFormFields";

export function ClassGoalStep({
	whoFor,
	goals,
	errors,
	audienceOptions,
	goalOptions,
	onChangeWhoFor,
	onToggleGoal,
	onBlur,
}: {
	whoFor: string;
	goals: string[];
	errors: Record<string, string>;
	audienceOptions: SelectOption[];
	goalOptions: SelectOption[];
	onChangeWhoFor: (value: string) => void;
	onToggleGoal: (value: string) => void;
	onBlur: (field: "whoFor" | "goals") => void;
}) {
	const { t } = useTranslation("common");

	return (
		<div className="flex flex-col gap-5">
			<SelectField
				id="class-audience"
				label={t("whoIsThisFor")}
				placeholder={t("whoIsThisFor")}
				value={whoFor}
				onChange={onChangeWhoFor}
				onBlur={() => onBlur("whoFor")}
				options={audienceOptions}
				requiredLabel={t("requiredLabel")}
				error={errors.whoFor ? t(errors.whoFor) : undefined}
			/>
			<CheckboxGroup
				label={t("goalLabel")}
				options={goalOptions}
				values={goals}
				onToggle={onToggleGoal}
				onBlur={() => onBlur("goals")}
				requiredLabel={t("requiredLabel")}
				error={errors.goals ? t(errors.goals) : undefined}
			/>
		</div>
	);
}
