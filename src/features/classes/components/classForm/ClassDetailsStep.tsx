"use client";

import { useTranslation } from "react-i18next";
import { cn } from "@/lib/utils";
import type { ClassApplicationFormState } from "../../types";
import type { SelectOption } from "../ClassFormFields";
import { SelectField, TextField } from "../ClassFormFields";

interface ClassDetailsStepProps {
	form: ClassApplicationFormState;
	errors: Record<string, string>;
	effectivePackage: string;
	packageOptions: SelectOption[];
	coachStyleOptions: SelectOption[];
	onUpdate: <Key extends keyof ClassApplicationFormState>(
		key: Key,
		value: ClassApplicationFormState[Key],
	) => void;
	onMarkTouched: (field: keyof ClassApplicationFormState) => void;
}

export function ClassDetailsStep({
	form,
	errors,
	effectivePackage,
	packageOptions,
	coachStyleOptions,
	onUpdate,
	onMarkTouched,
}: ClassDetailsStepProps) {
	const { t } = useTranslation("common");

	return (
		<div className="flex flex-col gap-5">
			<div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
				<TextField
					id="class-full-name"
					label={t("fullNameLabel")}
					placeholder={t("fullNamePlaceholder")}
					value={form.fullName}
					onChange={(value) => onUpdate("fullName", value)}
					onBlur={() => onMarkTouched("fullName")}
					requiredLabel={t("requiredLabel")}
					error={errors.fullName ? t(errors.fullName) : undefined}
					autoComplete="name"
					maxLength={120}
				/>
				<TextField
					id="class-email"
					type="email"
					label={t("emailLabel")}
					placeholder={t("emailPlaceholder")}
					value={form.email}
					onChange={(value) => onUpdate("email", value)}
					onBlur={() => onMarkTouched("email")}
					requiredLabel={t("requiredLabel")}
					error={errors.email ? t(errors.email) : undefined}
					autoComplete="email"
					maxLength={180}
				/>
				<TextField
					id="class-phone"
					type="tel"
					label={t("whatsappLabel")}
					placeholder="+234 800 000 0000"
					value={form.whatsappPhone}
					onChange={(value) => onUpdate("whatsappPhone", value)}
					onBlur={() => onMarkTouched("whatsappPhone")}
					requiredLabel={t("requiredLabel")}
					error={
						errors.whatsappPhone
							? t(errors.whatsappPhone)
							: undefined
					}
					autoComplete="tel"
					maxLength={40}
				/>
				<TextField
					id="class-location"
					label={t("basedInLabel")}
					placeholder="Lagos, Nigeria"
					value={form.basedIn}
					onChange={(value) => onUpdate("basedIn", value)}
					onBlur={() => onMarkTouched("basedIn")}
					requiredLabel={t("requiredLabel")}
					error={errors.basedIn ? t(errors.basedIn) : undefined}
					maxLength={100}
				/>
				<SelectField
					id="class-package"
					label={t("packageInterest")}
					placeholder={t("packageNotSure")}
					value={effectivePackage}
					onChange={(value) => onUpdate("packageInterest", value)}
					onBlur={() => onMarkTouched("packageInterest")}
					options={packageOptions}
					requiredLabel={t("requiredLabel")}
					error={
						errors.packageInterest
							? t(errors.packageInterest)
							: undefined
					}
				/>
				<SelectField
					id="class-coach-style"
					label={t("coachStyleLabel")}
					placeholder={t("coachStyleLabel")}
					value={form.coachStyle}
					onChange={(value) => onUpdate("coachStyle", value)}
					onBlur={() => onMarkTouched("coachStyle")}
					options={coachStyleOptions}
					requiredLabel={t("requiredLabel")}
					error={
						errors.coachStyle ? t(errors.coachStyle) : undefined
					}
				/>
			</div>

			<div className="flex flex-col gap-1.5">
				<label
					htmlFor="class-message"
					className="text-sm font-semibold text-[#02474F]"
				>
					{t("messageLabel")}{" "}
					<span className="font-normal text-[#1A4349]/50">
						({t("optional")})
					</span>
				</label>
				<textarea
					id="class-message"
					rows={4}
					maxLength={2000}
					value={form.message}
					onChange={(event) => onUpdate("message", event.target.value)}
					onBlur={() => onMarkTouched("message")}
					placeholder={t("messagePlaceholder")}
					className={cn(
						"w-full resize-y rounded-xl border-2 border-[#02474F]/15 bg-white px-3 py-2.5 text-sm text-[#02474F] outline-none transition-colors placeholder:text-[#1A4349]/40 focus:border-[#41A3AD]",
						errors.message && "border-red-400",
					)}
				/>
				{errors.message && (
					<p className="text-xs font-medium text-red-600">
						{t(errors.message)}
					</p>
				)}
			</div>

			<div className="flex flex-col gap-2">
				<label className="flex cursor-pointer items-start gap-3 text-sm text-[#1A4349]/80">
					<input
						type="checkbox"
						checked={form.consent}
						onChange={(event) => {
							onUpdate("consent", event.target.checked);
							onMarkTouched("consent");
						}}
						className="mt-0.5 h-4 w-4 accent-[#02474F]"
					/>
					<span>
						{t("consentContact")}{" "}
						<span className="font-normal text-[#1A4349]/50">
							({t("requiredLabel")})
						</span>
					</span>
				</label>
				{errors.consent && (
					<p className="text-xs font-medium text-red-600">
						{t(errors.consent)}
					</p>
				)}
			</div>
		</div>
	);
}
