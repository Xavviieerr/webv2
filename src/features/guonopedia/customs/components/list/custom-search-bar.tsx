"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { useTranslation } from "react-i18next";
import { useAppSelector } from "@/types/hooks";
import { Clock, Loader2, Palette, Search, X } from "lucide-react";
import { getCustomCategoryLabelKey, ROUTE_CUSTOMS } from "../../constants";
import type { CustomListItem } from "../../types";
import { useGetPublishedCustomsQuery } from "../../api";
import { useCustomSearch } from "../../hooks/use-custom-search";

export function CustomSearchBar({
	initialSearch,
	activeCategory,
}: {
	initialSearch: string;
	activeCategory: string;
}) {
	const { t } = useTranslation("common");
	const router = useRouter();
	const token = useAppSelector((state) => state.auth.token);
	const [showSuggestions, setShowSuggestions] = useState(false);
	const suggestionRef = useRef<HTMLDivElement>(null);
	const inputRef = useRef<HTMLInputElement>(null);

	const {
		value,
		setValue,
		debouncedValue,
		history,
		applySearch,
		clearSearch,
		rememberSearch,
		removeFromHistory,
		clearHistory,
	} = useCustomSearch(initialSearch);

	const { currentData, isFetching } = useGetPublishedCustomsQuery(
		{
			search: debouncedValue,
			page: 1,
			limit: 5,
			category: activeCategory,
		},
		{ skip: !token || !debouncedValue },
	);

	const suggestions: CustomListItem[] = currentData?.items ?? [];
	const trimmedValue = value.trim();
	const showHistory =
		showSuggestions && !trimmedValue && history.length > 0;
	const showResults =
		showSuggestions && debouncedValue && suggestions.length > 0;
	const showNoResults =
		showSuggestions &&
		debouncedValue &&
		!isFetching &&
		suggestions.length === 0;

	useEffect(() => {
		const handleClickOutside = (event: MouseEvent) => {
			if (
				suggestionRef.current &&
				!suggestionRef.current.contains(event.target as Node)
			) {
				setShowSuggestions(false);
			}
		};

		document.addEventListener("mousedown", handleClickOutside);
		return () =>
			document.removeEventListener("mousedown", handleClickOutside);
	}, []);

	const handleSelectSuggestion = (custom: CustomListItem) => {
		rememberSearch(trimmedValue || custom.title);
		setShowSuggestions(false);
		router.push(`${ROUTE_CUSTOMS}/${custom.id}`);
	};

	const handleHistorySelect = (term: string) => {
		applySearch(term);
		setShowSuggestions(false);
	};

	const handleSubmit = () => {
		applySearch(trimmedValue);
		setShowSuggestions(false);
	};

	const handleClear = () => {
		clearSearch();
		setShowSuggestions(false);
		inputRef.current?.focus();
	};

	return (
		<div ref={suggestionRef} className="relative w-full">
			<div className="relative flex w-full items-center rounded-full border border-[#02474F]/20">
				<Search
					strokeWidth={1.3}
					size={18}
					className="pointer-events-none absolute left-4 text-gray-500"
				/>
				<input
					ref={inputRef}
					type="text"
					value={value}
					onChange={(event) => setValue(event.target.value)}
					onFocus={() => setShowSuggestions(true)}
					onClick={() => setShowSuggestions(true)}
					onKeyDown={(event) => {
						if (event.key === "Enter") {
							event.preventDefault();
							handleSubmit();
						}
						if (event.key === "Escape") {
							setShowSuggestions(false);
						}
					}}
					placeholder={t("searchCustomsPlaceholder")}
					aria-label={t("searchCustomsPlaceholder")}
					className="w-full rounded-full bg-[#F2FEFF] py-3 pl-11 pr-10 text-sm text-[#0D4D4D] outline-none placeholder:text-[#0D4D4D]/40"
				/>
				<div className="absolute right-3 flex gap-2">
					{isFetching && debouncedValue ? (
						<Loader2
							size={18}
							className="mt-0.5 animate-spin text-gray-500"
						/>
					) : (
						trimmedValue && (
							<button
								type="button"
								onClick={handleClear}
								aria-label={t("clearAll")}
								className="rounded-full p-1 transition-colors hover:bg-[#D4E8EA]/50"
							>
								<X size={18} strokeWidth={1.3} />
							</button>
						)
					)}
				</div>
			</div>

			{showHistory && (
				<div className="absolute top-full left-0 right-0 z-50 mt-2 overflow-hidden rounded-xl border border-[#02474F]/10 bg-[#F2FEFF] shadow-lg">
					<div className="flex items-center justify-between border-b border-[#02474F]/5 px-4 py-2.5">
						<p className="text-xs font-medium text-[#0D4D4D]/50">
							{t("recentSearches")}
						</p>
						<button
							type="button"
							onMouseDown={(event) => {
								event.preventDefault();
								clearHistory();
							}}
							className="text-[11px] font-medium text-[#0E808D] transition-colors hover:text-[#0E808D]/80"
						>
							{t("clearAll")}
						</button>
					</div>
					<div className="max-h-48 overflow-y-auto py-1 custom-scrollbar">
						{history.map((term) => (
							<div
								key={term}
								className="group flex cursor-pointer items-center gap-2 px-4 py-1.5 hover:bg-[#D4E8EA]/40"
							>
								<button
									type="button"
									onMouseDown={(event) => {
										event.preventDefault();
										handleHistorySelect(term);
									}}
									className="flex flex-1 items-center gap-2.5 text-left"
								>
									<Clock
										strokeWidth={1.2}
										className="shrink-0 group-hover:text-[#0E808D]"
										size={14}
									/>
									<p className="truncate text-sm font-medium text-[#0D4D4D]">
										{term}
									</p>
								</button>
								<button
									type="button"
									onMouseDown={(event) => {
										event.preventDefault();
										removeFromHistory(term);
									}}
									className="shrink-0 cursor-pointer text-[#0D4D4D]/30 opacity-0 transition-colors hover:text-red-500 group-hover:opacity-100"
									aria-label={t("clearAll")}
								>
									<X strokeWidth={1.5} size={14} />
								</button>
							</div>
						))}
					</div>
				</div>
			)}

			{showResults && (
				<div className="absolute top-full left-0 right-0 z-50 mt-2 overflow-hidden rounded-xl border border-[#02474F]/10 bg-[#F2FEFF] shadow-lg">
					<div className="border-b border-[#02474F]/5 px-4 py-2.5">
						<p className="text-xs font-medium text-[#0D4D4D]/50">
							{t("customAndTradition")}
						</p>
					</div>
					<div className="max-h-48 overflow-y-auto py-1 custom-scrollbar">
						{suggestions.map((custom) => (
							<button
								key={custom.id}
								type="button"
								onClick={() => handleSelectSuggestion(custom)}
								className="group flex w-full items-center gap-2.5 px-4 py-2 text-left hover:bg-[#D4E8EA]/40"
							>
								<Palette
									strokeWidth={1.2}
									className="shrink-0 text-[#0D4D4D]/30 group-hover:text-[#0E808D]"
									size={14}
								/>
								<div className="flex min-w-0 flex-col">
									<p className="truncate text-sm font-medium text-[#02474F]">
										{custom.title}
									</p>
									<p className="truncate text-[11px] text-[#0D4D4D]/45">
										{t(
											getCustomCategoryLabelKey(
												custom.category,
											),
										)}
										{custom.subCategory
											? ` · ${custom.subCategory}`
											: ""}
									</p>
								</div>
							</button>
						))}
					</div>
					<button
						type="button"
						onMouseDown={(event) => {
							event.preventDefault();
							handleSubmit();
						}}
						className="flex w-full items-center gap-2 border-t border-[#02474F]/5 px-4 py-2.5 text-left text-xs font-medium text-[#0E808D] transition-colors hover:bg-[#D4E8EA]/40"
					>
						<Search size={13} />
						{t("searchGuono")} &ldquo;{trimmedValue}&rdquo;
					</button>
				</div>
			)}

			{showNoResults && (
				<div className="absolute top-full left-0 right-0 z-50 mt-2 overflow-hidden rounded-xl border border-[#02474F]/10 bg-[#F2FEFF] shadow-lg">
					<div className="px-4 py-4 text-center text-sm text-[#0D4D4D]/50">
						{t("noCustomsFoundFor", { term: trimmedValue })}
					</div>
					<button
						type="button"
						onMouseDown={(event) => {
							event.preventDefault();
							handleSubmit();
						}}
						className="flex w-full items-center gap-2 border-t border-[#02474F]/5 px-4 py-2.5 text-left text-xs font-medium text-[#0E808D] transition-colors hover:bg-[#D4E8EA]/40"
					>
						<Search size={13} />
						{t("searchGuono")} &ldquo;{trimmedValue}&rdquo;
					</button>
				</div>
			)}
		</div>
	);
}
