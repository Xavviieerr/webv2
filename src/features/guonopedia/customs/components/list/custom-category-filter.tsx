"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useTranslation } from "react-i18next";
import { IconCheck, IconChevronDown } from "@tabler/icons-react";
import { ALL_CUSTOM_CATEGORIES, CUSTOM_CATEGORY_OPTIONS } from "../../constants";

export function CustomCategoryFilter({
	activeCategory,
}: {
	activeCategory: string;
}) {
	const { t } = useTranslation("common");
	const router = useRouter();
	const pathname = usePathname();
	const searchParams = useSearchParams();
	const [open, setOpen] = useState(false);
	const ref = useRef<HTMLDivElement>(null);

	useEffect(() => {
		const handleClickOutside = (event: MouseEvent) => {
			if (ref.current && !ref.current.contains(event.target as Node)) {
				setOpen(false);
			}
		};
		document.addEventListener("mousedown", handleClickOutside);
		return () =>
			document.removeEventListener("mousedown", handleClickOutside);
	}, []);

	const options = [
		{ value: ALL_CUSTOM_CATEGORIES, label: t("customFilterAllCategories") },
		...CUSTOM_CATEGORY_OPTIONS.map((option) => ({
			value: option.value,
			label: t(option.labelKey),
		})),
	];
	const selected =
		options.find((option) => option.value === activeCategory) ?? options[0];

	const handleSelect = (value: string) => {
		const params = new URLSearchParams(searchParams.toString());
		if (value === ALL_CUSTOM_CATEGORIES) params.delete("category");
		else params.set("category", value);
		params.delete("page");

		const queryString = params.toString();
		router.replace(queryString ? `${pathname}?${queryString}` : pathname, {
			scroll: false,
		});
		setOpen(false);
	};

	return (
		<div ref={ref} className="relative">
			<button
				type="button"
				onClick={() => setOpen((previous) => !previous)}
				aria-haspopup="listbox"
				aria-expanded={open}
				className="flex h-10 min-w-[180px] cursor-pointer items-center gap-2 rounded-lg border border-[#0D4D4D]/15 bg-[#D4E8EA]/30 px-3 text-sm text-[#0D4D4D] transition-colors outline-none focus-visible:border-[#0E808D] focus-visible:ring-2 focus-visible:ring-[#0E808D]"
			>
				<span className="text-[#0D4D4D]/50">
					{t("customFilterCategory")}:
				</span>
				<span className="flex-1 truncate text-left">{selected.label}</span>
				<IconChevronDown
					size={14}
					className={`shrink-0 transition-transform ${open ? "rotate-180" : ""}`}
				/>
			</button>

			{open && (
				<div className="absolute top-full left-0 z-50 mt-1 w-full min-w-[220px] overflow-hidden rounded-lg border border-[#02474F]/10 bg-[#F2FEFF] shadow-lg">
					<div
						role="listbox"
						aria-label={t("customFilterCategory")}
						className="custom-scrollbar max-h-60 overflow-y-auto py-1"
					>
						{options.map((option) => {
							const isSelected = option.value === activeCategory;
							return (
								<button
									key={option.value}
									type="button"
									role="option"
									aria-selected={isSelected}
									onClick={() => handleSelect(option.value)}
									className={`flex w-full cursor-pointer items-center gap-2 px-3 py-2 text-left text-sm transition-colors ${
										isSelected
											? "bg-[#0E808D]/5 font-medium text-[#0E808D]"
											: "text-[#0D4D4D] hover:bg-[#D4E8EA]/40"
									}`}
								>
									<span className="flex-1 truncate">
										{option.label}
									</span>
									{isSelected && (
										<IconCheck size={14} className="shrink-0" />
									)}
								</button>
							);
						})}
					</div>
				</div>
			)}
		</div>
	);
}
