"use client";

import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@/components/ui/select";

export interface SelectOption {
	value: string;
	label: string;
}

interface FieldProps {
	id: string;
	label: string;
	error?: string;
	optionalLabel?: string;
	requiredLabel?: string;
	children: ReactNode;
}

export function Field({
	id,
	label,
	error,
	optionalLabel,
	requiredLabel,
	children,
}: FieldProps) {
	return (
		<div className="flex flex-col gap-1.5">
			<label htmlFor={id} className="text-sm font-semibold text-[#02474F]">
				{label}
				{requiredLabel && (
					<span className="font-normal text-[#1A4349]/50"> ({requiredLabel})</span>
				)}
				{optionalLabel && (
					<span className="font-normal text-[#1A4349]/50"> ({optionalLabel})</span>
				)}
			</label>
			{children}
			{error && <p className="text-xs font-medium text-red-600">{error}</p>}
		</div>
	);
}

const controlClassName =
	"w-full rounded-xl border-2 border-[#02474F]/15 bg-white px-3 py-2.5 text-sm text-[#02474F] outline-none transition-colors placeholder:text-[#1A4349]/40 focus:border-[#41A3AD]";

interface TextFieldProps {
	id: string;
	label: string;
	value: string;
	onChange: (value: string) => void;
	placeholder?: string;
	type?: "text" | "tel" | "email";
	error?: string;
	optionalLabel?: string;
	requiredLabel?: string;
	onBlur?: () => void;
	autoComplete?: string;
	maxLength?: number;
}

export function TextField({
	id,
	label,
	value,
	onChange,
	placeholder,
	type = "text",
	error,
	optionalLabel,
	requiredLabel,
	onBlur,
	autoComplete,
	maxLength,
}: TextFieldProps) {
	return (
		<Field
			id={id}
			label={label}
			error={error}
			optionalLabel={optionalLabel}
			requiredLabel={requiredLabel}
		>
			<input
				id={id}
				type={type}
				value={value}
				onChange={(event) => onChange(event.target.value)}
				onBlur={onBlur}
				placeholder={placeholder}
				autoComplete={autoComplete}
				maxLength={maxLength}
				className={cn(controlClassName, error && "border-red-400")}
			/>
		</Field>
	);
}

interface SelectFieldProps {
	id: string;
	label: string;
	value: string;
	onChange: (value: string) => void;
	options: SelectOption[];
	placeholder: string;
	error?: string;
	optionalLabel?: string;
	requiredLabel?: string;
	onBlur?: () => void;
	disabled?: boolean;
}

export function SelectField({
	id,
	label,
	value,
	onChange,
	options,
	placeholder,
	error,
	optionalLabel,
	requiredLabel,
	onBlur,
	disabled,
}: SelectFieldProps) {
	return (
		<Field
			id={id}
			label={label}
			error={error}
			optionalLabel={optionalLabel}
			requiredLabel={requiredLabel}
		>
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
						"flex h-auto min-h-11 w-full items-center justify-between gap-2 rounded-xl border-2 border-[#02474F]/15 bg-white px-3 py-2.5 text-sm text-[#02474F] outline-none transition-colors focus:border-[#41A3AD] focus-visible:ring-0 focus-visible:ring-offset-0 data-[placeholder]:text-[#1A4349]/40 [&>svg]:text-[#02474F]/50 [&>svg]:transition-transform data-[state=open]:[&>svg]:rotate-180",
						error && "border-red-400",
						disabled && "cursor-not-allowed opacity-60",
					)}
				>
					<SelectValue placeholder={placeholder} />
				</SelectTrigger>
				<SelectContent
					position="popper"
					sideOffset={6}
					className="z-[60] max-h-72 rounded-xl border border-[#02474F]/15 bg-white p-1.5 text-[#02474F] shadow-xl shadow-[#02474F]/10"
				>
					{options.map((option) => (
						<SelectItem
							key={option.value}
							value={option.value}
							className="cursor-pointer rounded-lg px-2.5 py-2 text-sm focus:bg-[#D4E8EA] focus:text-[#02474F] data-[state=checked]:bg-[#D4E8EA]/70 data-[state=checked]:font-semibold"
						>
							{option.label}
						</SelectItem>
					))}
				</SelectContent>
			</Select>
		</Field>
	);
}

interface CheckboxGroupProps {
	label: string;
	options: SelectOption[];
	values: string[];
	onToggle: (value: string) => void;
	error?: string;
	requiredLabel?: string;
	onBlur?: () => void;
}

export function CheckboxGroup({
	label,
	options,
	values,
	onToggle,
	error,
	requiredLabel,
	onBlur,
}: CheckboxGroupProps) {
	return (
		<fieldset className="flex flex-col gap-2" onBlur={onBlur}>
			<legend className="text-sm font-semibold text-[#02474F]">
				{label}
				{requiredLabel && (
					<span className="font-normal text-[#1A4349]/50"> ({requiredLabel})</span>
				)}
			</legend>
			<div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
				{options.map((option) => {
					const checked = values.includes(option.value);
					return (
						<label
							key={option.value}
							className={cn(
								"flex cursor-pointer items-center gap-2 rounded-xl border-2 px-3 py-2 text-sm transition-colors",
								checked
									? "border-[#02474F] bg-white text-[#02474F]"
									: "border-[#02474F]/15 bg-white/60 text-[#1A4349]/80 hover:border-[#41A3AD] hover:bg-white",
							)}
						>
							<input
								type="checkbox"
								checked={checked}
								onChange={() => onToggle(option.value)}
								className="h-4 w-4 accent-[#02474F]"
							/>
							<span>{option.label}</span>
						</label>
					);
				})}
			</div>
			{error && <p className="text-xs font-medium text-red-600">{error}</p>}
		</fieldset>
	);
}
