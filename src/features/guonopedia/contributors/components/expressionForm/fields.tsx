"use client";

import type { ReactNode } from "react";
import { useTranslation } from "react-i18next";
import { cn } from "@/lib/utils";
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@/components/ui/select";

export interface ExpressionSelectOption {
	value: string;
	label: string;
}

/**
 * Expression flow dropdown.
 *
 * Styled on the mint surfaces from the names directory. The chevron comes
 * from `SelectTrigger`; adding another one here duplicated it.
 */
export function ExpressionSelect({
	id,
	value,
	placeholder,
	options,
	onChange,
	onBlur,
	hasError,
	disabled,
}: {
	id: string;
	value: string;
	placeholder: string;
	options: ExpressionSelectOption[];
	onChange: (value: string) => void;
	onBlur?: () => void;
	hasError?: boolean;
	disabled?: boolean;
}) {
	return (
		<Select
			value={value || undefined}
			onValueChange={onChange}
			disabled={disabled}
		>
			<SelectTrigger
				id={id}
				onBlur={onBlur}
				disabled={disabled}
				className={cn(
					"flex h-auto min-h-11 w-full items-center justify-between gap-2 rounded-2xl border-2 border-primary/10 bg-[#F2FEFF] px-4 py-2.5 text-sm font-medium text-primary shadow-[inset_0_1px_0_rgba(255,255,255,0.7)] outline-none transition-all hover:border-primary/20 focus:border-primary-2 focus-visible:ring-0 focus-visible:ring-offset-0 data-[placeholder]:font-normal data-[placeholder]:text-primary/40 data-[state=open]:[&>svg]:rotate-180 [&>svg]:text-primary/45 [&>svg]:transition-transform",
					hasError && "border-red-400",
					disabled && "cursor-not-allowed opacity-60",
				)}
			>
				<SelectValue placeholder={placeholder} />
			</SelectTrigger>
			<SelectContent
				position="popper"
				sideOffset={6}
				className="z-[60] max-h-72 rounded-2xl border border-primary/10 bg-[#F2FEFF] p-1.5 text-primary shadow-xl shadow-primary/10"
			>
				{options.map((option) => (
					<SelectItem
						key={option.value}
						value={option.value}
						className="cursor-pointer rounded-xl px-3 py-2 text-sm focus:bg-[#D4E8EA] focus:text-primary data-[state=checked]:bg-[#D4E8EA]/80 data-[state=checked]:font-semibold"
					>
						{option.label}
					</SelectItem>
				))}
			</SelectContent>
		</Select>
	);
}

export function Field({
	id,
	label,
	required,
	optional,
	hint,
	error,
	children,
}: {
	id: string;
	label: string;
	required?: boolean;
	optional?: boolean;
	hint?: string;
	error?: string;
	children: ReactNode;
}) {
	const { t } = useTranslation("common");

	return (
		<div className="flex flex-col gap-2">
			<label
				htmlFor={id}
				className="flex flex-wrap items-baseline gap-x-1.5 text-sm font-semibold text-primary"
			>
				{label}
				{required && (
					<span className="text-[11px] font-medium uppercase tracking-wide text-primary/45">
						{t("requiredLabel")}
					</span>
				)}
				{optional && (
					<span className="text-[11px] font-medium uppercase tracking-wide text-primary/40">
						{t("optional")}
					</span>
				)}
			</label>
			{hint && (
				<p className="text-xs leading-relaxed text-primary/55">{hint}</p>
			)}
			{children}
			{error && (
				<p className="flex items-center gap-1 text-xs font-semibold text-red-600">
					<span className="inline-block h-1.5 w-1.5 rounded-full bg-red-500" />
					{error}
				</p>
			)}
		</div>
	);
}

export function inputClassName(hasError = false): string {
	return cn(
		"w-full rounded-2xl border-2 border-primary/10 bg-[#F2FEFF] px-4 py-3 text-sm text-primary shadow-[inset_0_1px_0_rgba(255,255,255,0.7)] outline-none transition-all placeholder:text-primary/35 hover:border-primary/20 focus:border-primary-2",
		hasError && "border-red-400",
	);
}
