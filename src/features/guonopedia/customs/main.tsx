"use client";

import { useCallback } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useTranslation } from "react-i18next";
import { ALL_CUSTOM_CATEGORIES, ROUTE_CUSTOMS } from "./constants";
import type { CustomQuery } from "./types";
import { useCustomListQuery } from "./hooks";
import {
	CustomCard,
	CustomCategoryFilter,
	CustomEmptyState,
	CustomErrorState,
	CustomListSkeleton,
	CustomPagination,
	CustomSearchBar,
	CustomsHeader,
} from "./components";

export default function CustomsContent({ query }: { query: CustomQuery }) {
	const { t } = useTranslation("common");
	const router = useRouter();
	const searchParams = useSearchParams();
	const { data, isLoading, isError, hasToken, refetch } =
		useCustomListQuery(query);

	const items = data?.items ?? [];
	const total = data?.total ?? 0;
	const totalPages = data?.totalPages ?? 0;
	const currentPage = data?.page && data.page > 0 ? data.page : query.page;
	const hasFilters =
		Boolean(query.search) || query.category !== ALL_CUSTOM_CATEGORIES;
	const showInitialLoading = (!hasToken || isLoading) && !data && !isError;

	const handlePageChange = useCallback(
		(page: number) => {
			const params = new URLSearchParams(searchParams.toString());
			if (page <= 1) params.delete("page");
			else params.set("page", String(page));

			const queryString = params.toString();
			router.push(
				queryString ? `${ROUTE_CUSTOMS}?${queryString}` : ROUTE_CUSTOMS,
				{ scroll: false },
			);
			window.scrollTo({ top: 0, behavior: "smooth" });
		},
		[router, searchParams],
	);

	return (
		<div className="flex w-full flex-col items-center px-4 py-2 md:px-10 lg:px-20">
			<div className="mt-8 flex w-full max-w-2xl flex-col items-center">
				<CustomsHeader />
				<CustomSearchBar
					initialSearch={query.search}
					activeCategory={query.category}
				/>
			</div>

			<div className="my-4 flex w-full items-center justify-between gap-3 lg:my-10">
				<CustomCategoryFilter activeCategory={query.category} />
				{total > 0 && (
					<p className="hidden shrink-0 whitespace-nowrap text-sm text-[#0D4D4D]/60 sm:block">
						{t("customsCount", { count: total })}
					</p>
				)}
			</div>

			{showInitialLoading ? (
				<CustomListSkeleton />
			) : isError ? (
				<CustomErrorState
					message={t("loadPublishedCustomsFailed")}
					onRetry={refetch}
				/>
			) : items.length > 0 ? (
				<>
					<div className="grid w-full grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
						{items.map((custom) => (
							<CustomCard key={custom.id} custom={custom} />
						))}
					</div>
					<CustomPagination
						currentPage={currentPage}
						totalPages={totalPages}
						onPageChange={handlePageChange}
					/>
				</>
			) : (
				<CustomEmptyState
					title={t("noCustomsMatchTitle")}
					description={t("noCustomsPediaDescription")}
					actionHref={hasFilters ? ROUTE_CUSTOMS : undefined}
					actionLabel={hasFilters ? t("clearAll") : undefined}
				/>
			)}
		</div>
	);
}
