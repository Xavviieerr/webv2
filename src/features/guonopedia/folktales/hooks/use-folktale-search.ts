"use client";

import { useCallback, useEffect, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useDebounce } from "@/hooks/useDebounce";

const HISTORY_KEY = "folktalesSearchHistory";
const MAX_HISTORY = 10;
const SUGGESTION_DEBOUNCE_MS = 400;

function loadHistory(): string[] {
	if (typeof window === "undefined") return [];
	try {
		const saved = localStorage.getItem(HISTORY_KEY);
		return saved ? JSON.parse(saved) : [];
	} catch {
		return [];
	}
}

function persistHistory(history: string[]) {
	try {
		localStorage.setItem(HISTORY_KEY, JSON.stringify(history));
	} catch {
		// Storage can be unavailable (private mode); history is non-critical.
	}
}

/**
 * Owns the search input, recent searches, and the URL hand-off. The list only
 * updates when the user commits a search (Enter, a history item or the
 * "search for" row), while suggestions are debounced separately.
 */
export function useFolktaleSearch(initialSearch: string) {
	const router = useRouter();
	const pathname = usePathname();
	const searchParams = useSearchParams();
	const [value, setValue] = useState(initialSearch);
	const [history, setHistory] = useState<string[]>(loadHistory);
	const debouncedValue = useDebounce(value.trim(), SUGGESTION_DEBOUNCE_MS);

	useEffect(() => {
		setValue(initialSearch);
	}, [initialSearch]);

	const buildUrl = useCallback(
		(term: string) => {
			const params = new URLSearchParams(searchParams.toString());
			if (term) params.set("search", term);
			else params.delete("search");
			params.delete("page");

			const queryString = params.toString();
			return queryString ? `${pathname}?${queryString}` : pathname;
		},
		[pathname, searchParams],
	);

	const rememberSearch = useCallback((term: string) => {
		const normalized = term.toLowerCase().trim();
		if (!normalized) return;

		setHistory((previous) => {
			const filtered = previous.filter((item) => item !== normalized);
			const next =
				filtered.length >= MAX_HISTORY
					? [normalized, ...filtered.slice(0, MAX_HISTORY - 1)]
					: [normalized, ...filtered];
			persistHistory(next);
			return next;
		});
	}, []);

	const applySearch = useCallback(
		(term: string) => {
			const trimmed = term.trim();
			setValue(trimmed);
			rememberSearch(trimmed);
			router.replace(buildUrl(trimmed), { scroll: false });
		},
		[buildUrl, rememberSearch, router],
	);

	const clearSearch = useCallback(() => {
		setValue("");
		router.replace(buildUrl(""), { scroll: false });
	}, [buildUrl, router]);

	const removeFromHistory = useCallback((term: string) => {
		const normalized = term.toLowerCase().trim();
		setHistory((previous) => {
			const next = previous.filter((item) => item !== normalized);
			persistHistory(next);
			return next;
		});
	}, []);

	const clearHistory = useCallback(() => {
		setHistory([]);
		persistHistory([]);
	}, []);

	return {
		value,
		setValue,
		debouncedValue,
		history,
		applySearch,
		clearSearch,
		rememberSearch,
		removeFromHistory,
		clearHistory,
	};
}
