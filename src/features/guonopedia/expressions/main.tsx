"use client";

import { useCallback } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useTranslation } from "react-i18next";
import {
	ALL_EXPRESSION_KINDS,
	ALL_EXPRESSION_THEMES,
	ROUTE_EXPRESSIONS,
} from "./constants";
import type { ExpressionQuery } from "./types";
import { useExpressionListQuery } from "./hooks";
import { buildExpressionHref } from "./utils";
import { ScopeContributeButton } from "@/features/guonopedia/contributors/components/ScopeContributeButton";
import {
	ExpressionCard,
	ExpressionEmptyState,
	ExpressionErrorState,
	ExpressionKindFilter,
	ExpressionListSkeleton,
	ExpressionPagination,
	ExpressionSearchBar,
	ExpressionThemeFilter,
	ExpressionsHeader,
} from "./components";

export default function ExpressionsContent({
	query,
}: {
	query: ExpressionQuery;
}) {
	const { t } = useTranslation("common");
	const router = useRouter();
	const searchParams = useSearchParams();
	const { data, isLoading, hasToken, isError, refetch } =
		useExpressionListQuery(query);

	const items = data?.items ?? [];
	const total = data?.total ?? 0;
	const totalPages = data?.totalPages ?? 0;
	const currentPage = data?.page && data.page > 0 ? data.page : query.page;
	const hasFilters =
		Boolean(query.search) ||
		query.kind !== ALL_EXPRESSION_KINDS ||
		query.theme !== ALL_EXPRESSION_THEMES;
	const showInitialLoading = (!hasToken || isLoading) && !data && !isError;

	const handlePageChange = useCallback(
		(page: number) => {
			router.push(
				buildExpressionHref(searchParams, {
					page: page <= 1 ? null : page,
				}),
				{ scroll: false },
			);
			window.scrollTo({ top: 0, behavior: "smooth" });
		},
		[router, searchParams],
	);

	return (
		<div className="flex w-full flex-col items-center px-4 py-2 font-plus-sans md:px-10 lg:px-20">
			<div className="mt-8 flex w-full max-w-2xl flex-col items-center">
				<ExpressionsHeader />
				{total > 0 && (
					<p className="mb-2 text-sm text-primary/60">
						{t("expressionsCount", { count: total })}
					</p>
				)}
				<ExpressionSearchBar initialSearch={query.search} />
			</div>

			<div className="my-4 flex w-full flex-col gap-3 lg:my-8">
				<div className="flex w-full flex-wrap items-center justify-between gap-3">
					<ExpressionKindFilter activeKind={query.kind} />
					<ScopeContributeButton scope="expression" className="ml-auto" />
				</div>
				<div className="flex w-full flex-wrap items-center gap-3">
					<ExpressionThemeFilter activeTheme={query.theme} />
				</div>
			</div>

			{showInitialLoading ? (
				<ExpressionListSkeleton />
			) : isError ? (
				<ExpressionErrorState
					message={t("loadExpressionsFailed")}
					onRetry={refetch}
				/>
			) : items.length > 0 ? (
				<>
					<div className="grid w-full grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
						{items.map((expression) => (
							<ExpressionCard
								key={expression.id}
								expression={expression}
							/>
						))}
					</div>
					<ExpressionPagination
						currentPage={currentPage}
						totalPages={totalPages}
						onPageChange={handlePageChange}
					/>
				</>
			) : (
				<ExpressionEmptyState
					title={t("noExpressionsMatchTitle")}
					description={t("noExpressionsReaderDescription")}
					actionHref={hasFilters ? ROUTE_EXPRESSIONS : undefined}
					actionLabel={hasFilters ? t("clearFilters") : undefined}
				/>
			)}
		</div>
	);
}
