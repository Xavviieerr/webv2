"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useTranslation } from "react-i18next";
import { IconLoader2, IconSearch, IconX } from "@tabler/icons-react";
import { cn } from "@/lib/utils";
import {
	ALL_EXPRESSION_KINDS,
	ALL_EXPRESSION_THEMES,
	EXPRESSION_KIND_OPTIONS,
} from "../constants";
import { buildExpressionHref, getExpressionLanguageFromLocale } from "../utils";
import { useGetExpressionThemesQuery } from "@/features/guonopedia/contributors/api/expressionEndpoints";
import { ExpressionSelect } from "@/features/guonopedia/contributors/components/expressionForm/fields";

export function ExpressionSearchBar({
	initialSearch,
}: {
	initialSearch: string;
}) {
	const { t } = useTranslation("common");
	const router = useRouter();
	const searchParams = useSearchParams();
	const [value, setValue] = useState(initialSearch);

	useEffect(() => {
		setValue(initialSearch);
	}, [initialSearch]);

	const submit = (term: string) => {
		router.push(
			buildExpressionHref(searchParams, {
				search: term.trim() || null,
				page: null,
			}),
			{ scroll: false },
		);
	};

	return (
		<div className="relative flex w-full items-center rounded-full border border-[#02474F]/20">
			<IconSearch
				strokeWidth={1.4}
				className="pointer-events-none absolute left-4 h-[18px] w-[18px] text-primary/50"
			/>
			<input
				type="search"
				value={value}
				onChange={(event) => setValue(event.target.value)}
				onKeyDown={(event) => {
					if (event.key === "Enter") {
						event.preventDefault();
						submit(value);
					}
					if (event.key === "Escape") {
						setValue("");
						submit("");
					}
				}}
				placeholder={t("searchExpressionsPlaceholder")}
				aria-label={t("searchExpressionsPlaceholder")}
				className="w-full rounded-full bg-[#F2FEFF] py-3 pl-11 pr-10 text-sm text-[#0D4D4D] outline-none placeholder:text-[#0D4D4D]/40 [&::-webkit-search-cancel-button]:hidden"
			/>
			{value.trim() && (
				<button
					type="button"
					onClick={() => {
						setValue("");
						submit("");
					}}
					aria-label={t("clearAll")}
					className="absolute right-3 rounded-full p-1 transition-colors hover:bg-[#D4E8EA]/50"
				>
					<IconX size={18} strokeWidth={1.4} />
				</button>
			)}
		</div>
	);
}

export function ExpressionKindFilter({
	activeKind,
}: {
	activeKind: string;
}) {
	const { t } = useTranslation("common");
	const router = useRouter();
	const searchParams = useSearchParams();

	const options = [
		{ value: ALL_EXPRESSION_KINDS, label: t("expressionFilterAllKinds") },
		...EXPRESSION_KIND_OPTIONS.map((option) => ({
			value: option.value,
			label: t(option.labelKey),
		})),
	];

	const handleSelect = (value: string) => {
		router.replace(
			buildExpressionHref(searchParams, {
				kind: value === ALL_EXPRESSION_KINDS ? null : value,
				page: null,
			}),
			{ scroll: false },
		);
	};

	return (
		<div
			role="group"
			aria-label={t("expressionFilterKind")}
			className="flex flex-wrap items-center gap-2"
		>
			{options.map((option) => {
				const isActive = option.value === activeKind;
				return (
					<button
						key={option.value}
						type="button"
						aria-pressed={isActive}
						onClick={() => handleSelect(option.value)}
						className={cn(
							"rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors",
							isActive
								? "border-primary bg-primary text-base-yellow"
								: "border-dashed border-primary/25 bg-secondary-foreground/5 text-primary hover:border-primary/50",
						)}
					>
						{option.label}
					</button>
				);
			})}
		</div>
	);
}

export function ExpressionThemeFilter({
	activeTheme,
}: {
	activeTheme: string;
}) {
	const { t, i18n } = useTranslation("common");
	const router = useRouter();
	const searchParams = useSearchParams();
	const language = getExpressionLanguageFromLocale(i18n.language);
	const { data, isLoading, isError } = useGetExpressionThemesQuery(language);
	const themes = data ?? [];

	const handleSelect = (value: string) => {
		router.replace(
			buildExpressionHref(searchParams, {
				theme: value === ALL_EXPRESSION_THEMES ? null : value,
				page: null,
			}),
			{ scroll: false },
		);
	};

	if (isLoading) {
		return (
			<div className="flex h-10 items-center gap-2 rounded-lg border border-[#0D4D4D]/15 bg-[#D4E8EA]/30 px-3 text-xs text-[#0D4D4D]/60">
				<IconLoader2 className="h-4 w-4 animate-spin" />
				{t("loading")}
			</div>
		);
	}

	if (isError || themes.length === 0) return null;

	return (
		<div className="flex flex-wrap items-center gap-2">
			<span className="text-xs font-semibold uppercase tracking-wide text-primary/55">
				{t("themeFilterLabel")}
			</span>
			<div className="w-[210px]">
				<ExpressionSelect
					id="expression-theme-filter"
					value={activeTheme}
					placeholder={t("expressionThemesAll")}
					options={[
						{
							value: ALL_EXPRESSION_THEMES,
							label: t("expressionThemesAll"),
						},
						...themes.map((theme) => ({
							value: theme.slug ?? theme.id,
							label: theme.name ?? theme.slug ?? theme.id,
						})),
					]}
					onChange={handleSelect}
				/>
			</div>
		</div>
	);
}
