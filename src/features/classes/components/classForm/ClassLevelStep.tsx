"use client";

import { useTranslation } from "react-i18next";
import type { ClassApplicationFormState } from "../../types";
import type { SelectOption } from "../ClassFormFields";
import { SelectField, TextField } from "../ClassFormFields";

interface ClassLevelStepProps {
	form: ClassApplicationFormState;
	errors: Record<string, string>;
	levelOptions: SelectOption[];
	dialectOptions: SelectOption[];
	practiceOptions: SelectOption[];
	sessionOptions: SelectOption[];
	onUpdate: <Key extends keyof ClassApplicationFormState>(
		key: Key,
		value: ClassApplicationFormState[Key],
	) => void;
	onMarkTouched: (field: keyof ClassApplicationFormState) => void;
}

export function ClassLevelStep({
	form,
	errors,
	levelOptions,
	dialectOptions,
	practiceOptions,
	sessionOptions,
	onUpdate,
	onMarkTouched,
}: ClassLevelStepProps) {
	const { t } = useTranslation("common");

	return (
		<div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
			<SelectField
				id="class-level"
				label={t("urhoboLevelLabel")}
				placeholder={t("urhoboLevelLabel")}
				value={form.urhoboLevel}
				onChange={(value) => onUpdate("urhoboLevel", value)}
				onBlur={() => onMarkTouched("urhoboLevel")}
				options={levelOptions}
				requiredLabel={t("requiredLabel")}
				error={errors.urhoboLevel ? t(errors.urhoboLevel) : undefined}
			/>
			<SelectField
				id="class-dialect"
				label={t("dialectLabel")}
				placeholder={t("dialectUnknown")}
				value={form.dialect}
				onChange={(value) => {
					onUpdate("dialect", value);
					if (value !== "other") onUpdate("dialectOther", "");
					onMarkTouched("dialect");
				}}
				onBlur={() => onMarkTouched("dialect")}
				options={dialectOptions}
				requiredLabel={t("requiredLabel")}
				error={errors.dialect ? t(errors.dialect) : undefined}
			/>
			{form.dialect === "other" && (
				<div className="sm:col-span-2">
					<TextField
						id="class-dialect-other"
						label={t("dialectOtherLabel")}
						placeholder={t("dialectOtherPlaceholder")}
						value={form.dialectOther}
						onChange={(value) => onUpdate("dialectOther", value)}
						onBlur={() => onMarkTouched("dialectOther")}
						requiredLabel={t("requiredLabel")}
						error={
							errors.dialectOther
								? t(errors.dialectOther)
								: undefined
						}
						maxLength={100}
					/>
				</div>
			)}
			<SelectField
				id="class-practice"
				label={t("practiceTimeLabel")}
				placeholder={t("practiceTimeLabel")}
				value={form.minutesPerDay}
				onChange={(value) => onUpdate("minutesPerDay", value)}
				onBlur={() => onMarkTouched("minutesPerDay")}
				options={practiceOptions}
				requiredLabel={t("requiredLabel")}
				error={
					errors.minutesPerDay ? t(errors.minutesPerDay) : undefined
				}
			/>
			<SelectField
				id="class-session"
				label={t("preferredSessionTime")}
				placeholder={t("preferredSessionTime")}
				value={form.preferredSessionTime}
				onChange={(value) => onUpdate("preferredSessionTime", value)}
				onBlur={() => onMarkTouched("preferredSessionTime")}
				options={sessionOptions}
				requiredLabel={t("requiredLabel")}
				error={
					errors.preferredSessionTime
						? t(errors.preferredSessionTime)
						: undefined
				}
			/>
		</div>
	);
}
