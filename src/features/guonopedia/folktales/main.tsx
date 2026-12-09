"use client";

import { useCallback } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useTranslation } from "react-i18next";
import { ALL_FOLKTALE_TYPES, ROUTE_FOLKTALES } from "./constants";
import type { FolktaleQuery } from "./types";
import { useFolktaleListQuery } from "./hooks";
import { ScopeContributeButton } from "@/features/guonopedia/contributors/components/ScopeContributeButton";
import {
	FolktaleCard,
	FolktaleEmptyState,
	FolktaleErrorState,
	FolktaleListSkeleton,
	FolktalePagination,
	FolktaleSearchBar,
	FolktaleTypeFilter,
	FolktalesHeader,
} from "./components";

export default function FolktalesContent({ query }: { query: FolktaleQuery }) {
	const { t } = useTranslation("common");
	const router = useRouter();
	const searchParams = useSearchParams();
	const { data, isLoading, isFetching, isError, hasToken, refetch } =
		useFolktaleListQuery(query);

	const items = data?.items ?? [];
	const total = data?.total ?? 0;
	const totalPages = data?.totalPages ?? 0;
	const currentPage = data?.page && data.page > 0 ? data.page : query.page;
	const hasFilters =
		Boolean(query.search) || query.type !== ALL_FOLKTALE_TYPES;
	const showInitialLoading = (!hasToken || isLoading) && !data && !isError;

	const handlePageChange = useCallback(
		(page: number) => {
			const params = new URLSearchParams(searchParams.toString());
			if (page <= 1) params.delete("page");
			else params.set("page", String(page));

			const queryString = params.toString();
			router.push(
				queryString
					? `${ROUTE_FOLKTALES}?${queryString}`
					: ROUTE_FOLKTALES,
				{ scroll: false },
			);
			window.scrollTo({ top: 0, behavior: "smooth" });
		},
		[router, searchParams],
	);

	return (
		<div className="flex w-full flex-col items-center px-4 py-2 md:px-10 lg:px-20">
			<div className="mt-8 flex w-full max-w-2xl flex-col items-center">
				<FolktalesHeader />
				{total > 0 && (
					<p className="mb-2 text-sm text-gray-500">
						{t("folktalesCount", { count: total })}
					</p>
				)}
				<FolktaleSearchBar
					initialSearch={query.search}
					activeType={query.type}
				/>
			</div>

			<div className="my-4 flex w-full flex-wrap items-center justify-between gap-3 lg:my-10">
				<FolktaleTypeFilter activeType={query.type} />
				<ScopeContributeButton scope="folktales" className="ml-auto" />
			</div>

			{showInitialLoading ? (
				<FolktaleListSkeleton />
			) : isError ? (
				<FolktaleErrorState
					message={t("loadPublishedFolktalesFailed")}
					onRetry={refetch}
				/>
			) : items.length > 0 ? (
				<>
					<div className="grid w-full grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
						{items.map((folktale) => (
							<FolktaleCard
								key={folktale.id}
								folktale={folktale}
							/>
						))}
					</div>
					<FolktalePagination
						currentPage={currentPage}
						totalPages={totalPages}
						onPageChange={handlePageChange}
					/>
				</>
			) : (
				<FolktaleEmptyState
					title={t("noFolktalesMatchTitle")}
					description={t("noFolktalesPediaDescription")}
					actionHref={hasFilters ? ROUTE_FOLKTALES : undefined}
					actionLabel={hasFilters ? t("clearAll") : undefined}
				/>
			)}
		</div>
	);
}
