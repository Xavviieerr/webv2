"use client";

import { useEffect, useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import {
	IconCheck,
	IconLoader2,
	IconSearch,
	IconX,
} from "@tabler/icons-react";
import { cn } from "@/lib/utils";
import {
	useGetPublishedFolktaleQuery,
	useGetPublishedFolktalesQuery,
} from "@/features/guonopedia/folktales/api";
import { getFolktaleTypeLabelKey } from "@/features/guonopedia/folktales/constants";

const ORIGIN_PAGE_SIZE = 8;

export function FolktaleOriginPicker({
	id,
	value,
	onChange,
}: {
	id: string;
	value: string;
	onChange: (folktaleId: string) => void;
}) {
	const { t } = useTranslation("common");
	const [search, setSearch] = useState("");
	const [debouncedSearch, setDebouncedSearch] = useState("");
	const [page, setPage] = useState(1);

	useEffect(() => {
		const timeout = window.setTimeout(() => {
			setDebouncedSearch(search.trim());
			setPage(1);
		}, 300);
		return () => window.clearTimeout(timeout);
	}, [search]);

	const queryArgs = useMemo(
		() => ({
			page,
			limit: ORIGIN_PAGE_SIZE,
			search: debouncedSearch || undefined,
		}),
		[page, debouncedSearch],
	);

	const {
		data,
		isLoading,
		isFetching,
		isError,
		refetch,
	} = useGetPublishedFolktalesQuery(queryArgs);

	const folktales = useMemo(
		() =>
			(data?.items ?? []).filter(
				(folktale) => folktale.status === "approved",
			),
		[data],
	);

	const selectedInResults = folktales.find(
		(folktale) => folktale.id === value,
	);
	const { data: selectedDetail } = useGetPublishedFolktaleQuery(value, {
		skip: !value || Boolean(selectedInResults),
	});
	const selectedTitle = value
		? (selectedInResults?.title ??
			selectedDetail?.title ??
			t("expressionOriginFolktaleLinked"))
		: "";

	const total = data?.total ?? 0;
	const totalPages = data?.totalPages ?? 0;
	const currentPage =
		typeof data?.page === "number" && data.page > 0 ? data.page : page;

	return (
		<div className="flex flex-col gap-3">
			<div className="relative flex w-full items-center">
				<IconSearch className="pointer-events-none absolute left-3.5 h-4 w-4 text-primary/45" />
				<input
					id={id}
					type="search"
					value={search}
					onChange={(event) => setSearch(event.target.value)}
					placeholder={t("expressionOriginSearchPlaceholder")}
					className="w-full rounded-2xl border-2 border-primary/10 bg-[#F2FEFF] py-2.5 pl-10 pr-10 text-sm text-primary outline-none transition-all placeholder:text-primary/35 hover:border-primary/20 focus:border-primary-2 [&::-webkit-search-cancel-button]:hidden"
				/>
				{search && (
					<button
						type="button"
						onClick={() => setSearch("")}
						aria-label={t("clearAll")}
						className="absolute right-3 rounded-full p-1 text-primary/50 transition-colors hover:bg-secondary-foreground/10 hover:text-primary"
					>
						<IconX className="h-4 w-4" />
					</button>
				)}
			</div>

			<p className="text-xs leading-relaxed text-primary/55">
				{t("expressionOriginSearchHint")}
			</p>

			{value && (
				<div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-primary/15 bg-secondary-foreground/5 px-4 py-3">
					<div className="flex min-w-0 items-center gap-2.5">
						<span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary text-base-yellow">
							<IconCheck className="h-3.5 w-3.5" />
						</span>
						<div className="flex min-w-0 flex-col">
							<span className="text-[10px] font-bold uppercase tracking-[0.14em] text-primary/45">
								{t("expressionOriginSelected")}
							</span>
							<span className="truncate text-sm font-semibold text-primary">
								{selectedTitle}
							</span>
						</div>
					</div>
					<button
						type="button"
						onClick={() => onChange("")}
						className="inline-flex items-center gap-1 rounded-full border border-primary/20 bg-white/60 px-3 py-1.5 text-[11px] font-semibold text-primary transition-colors hover:border-primary/40"
					>
						<IconX className="h-3 w-3" />
						{t("expressionOriginClearSelection")}
					</button>
				</div>
			)}

			{isLoading ? (
				<div className="flex items-center justify-center gap-2 rounded-2xl border border-dashed border-primary/20 bg-secondary-foreground/5 px-4 py-8 text-sm text-primary/60">
					<IconLoader2 className="h-4 w-4 animate-spin" />
					{t("expressionOriginLoading")}
				</div>
			) : isError ? (
				<div className="flex flex-col items-start gap-3 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
					<p>{t("expressionOriginUnavailable")}</p>
					<button
						type="button"
						onClick={() => refetch()}
						className="rounded-lg bg-primary px-3.5 py-2 text-xs font-semibold text-base-yellow transition-opacity hover:opacity-90"
					>
						{t("tryAgain")}
					</button>
				</div>
			) : folktales.length === 0 ? (
				<div className="rounded-2xl border border-dashed border-primary/20 bg-secondary-foreground/5 px-4 py-6 text-sm text-primary/60">
					{debouncedSearch
						? t("expressionOriginNoMatches")
						: t("expressionOriginNoFolktales")}
				</div>
			) : (
				<>
					<div className="flex flex-wrap items-center justify-between gap-2">
						<span className="text-xs font-medium text-primary/55">
							{t("expressionOriginResultsCount", { total })}
						</span>
						{isFetching && (
							<IconLoader2 className="h-4 w-4 animate-spin text-primary/45" />
						)}
					</div>

					<ul className="flex flex-col gap-2">
						{folktales.map((folktale) => {
							const selected = folktale.id === value;
							return (
								<li key={folktale.id}>
									<button
										type="button"
										aria-pressed={selected}
										onClick={() => onChange(folktale.id)}
										className={cn(
											"flex w-full items-start justify-between gap-3 rounded-2xl border px-4 py-3 text-left transition-colors",
											selected
												? "border-primary bg-primary/10"
												: "border-primary/10 bg-[#F2FEFF] hover:border-primary/30 hover:bg-secondary-foreground/10",
										)}
									>
										<span className="flex min-w-0 flex-col gap-1">
											<span className="text-sm font-semibold text-primary">
												{folktale.title}
											</span>
											<span className="flex flex-wrap items-center gap-2 text-[11px] text-primary/55">
												<span>
													{t(
														getFolktaleTypeLabelKey(
															folktale.type,
														),
													)}
												</span>
												{folktale.readingTimeMinutes > 0 && (
													<span>
														{t("folktaleReadingTime", {
															count: folktale.readingTimeMinutes,
														})}
													</span>
												)}
											</span>
										</span>
										{selected && (
											<span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary text-base-yellow">
												<IconCheck className="h-3 w-3" />
											</span>
										)}
									</button>
								</li>
							);
						})}
					</ul>

					{totalPages > 1 && (
						<div className="flex items-center justify-between gap-3">
							<button
								type="button"
								disabled={currentPage <= 1 || isFetching}
								onClick={() =>
									setPage(Math.max(1, currentPage - 1))
								}
								className="rounded-full border border-primary/20 bg-secondary-foreground/5 px-4 py-1.5 text-xs font-semibold text-primary transition-colors hover:bg-secondary-foreground/10 disabled:cursor-not-allowed disabled:opacity-40"
							>
								{t("previousPage")}
							</button>
							<span className="text-xs font-medium text-primary/55">
								{currentPage} / {totalPages}
							</span>
							<button
								type="button"
								disabled={currentPage >= totalPages || isFetching}
								onClick={() =>
									setPage(Math.min(totalPages, currentPage + 1))
								}
								className="rounded-full border border-primary/20 bg-secondary-foreground/5 px-4 py-1.5 text-xs font-semibold text-primary transition-colors hover:bg-secondary-foreground/10 disabled:cursor-not-allowed disabled:opacity-40"
							>
								{t("nextPage")}
							</button>
						</div>
					)}
				</>
			)}
		</div>
	);
}
