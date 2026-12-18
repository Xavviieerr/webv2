"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useTranslation } from "react-i18next";
import {
	IconArrowLeft,
	IconMessage,
	IconPlus,
} from "@tabler/icons-react";
import {
	EXPRESSION_CONTRIBUTE_PATH,
	EXPRESSION_KIND_OPTIONS,
	EXPRESSION_PAGE_SIZE,
	EXPRESSION_STATUS_OPTIONS,
} from "@/features/guonopedia/expressions/constants";
import { useGetMyExpressionsQuery } from "../api/expressionEndpoints";
import { ExpressionAccessGate } from "./ExpressionAccessGate";
import { ExpressionCard } from "./ExpressionCard";
import { ExpressionsWorkspaceEmptyState } from "./ExpressionsWorkspaceEmptyState";
import { ExpressionsWorkspaceFilters } from "./ExpressionsWorkspaceFilters";
import { ExpressionsWorkspacePagination } from "./ExpressionsWorkspacePagination";

const ALL_FILTER_VALUE = "all";
const WORKSPACE_PATH = EXPRESSION_CONTRIBUTE_PATH;

export function ExpressionsWorkspace() {
	const { t } = useTranslation("common");
	const [page, setPage] = useState(1);
	const [kind, setKind] = useState("");
	const [status, setStatus] = useState("");

	const query = useMemo(
		() => ({
			page,
			limit: EXPRESSION_PAGE_SIZE,
			kind: kind || undefined,
			status: status || undefined,
		}),
		[page, kind, status],
	);

	const { data, isLoading, isFetching, isError, refetch } =
		useGetMyExpressionsQuery(query);

	const total = data?.total ?? 0;
	const limit = data?.limit ?? EXPRESSION_PAGE_SIZE;
	const currentPage = data?.page ?? page;
	const totalPages = data?.totalPages ?? 0;
	const from = total === 0 ? 0 : (currentPage - 1) * limit + 1;
	const to = Math.min(currentPage * limit, total);
	const hasFilters = Boolean(kind || status);
	const showInitialLoading = isLoading && !data;

	const kindOptions = useMemo(
		() => [
			{
				value: ALL_FILTER_VALUE,
				label: t("expressionFilterAllKinds"),
			},
			...EXPRESSION_KIND_OPTIONS.map((option) => ({
				value: option.value,
				label: t(option.labelKey),
			})),
		],
		[t],
	);

	const statusOptions = useMemo(
		() => [
			{
				value: ALL_FILTER_VALUE,
				label: t("expressionFilterAllStatuses"),
			},
			...EXPRESSION_STATUS_OPTIONS.map((option) => ({
				value: option.value,
				label: t(option.labelKey),
			})),
		],
		[t],
	);

	const clearFilters = () => {
		setKind("");
		setStatus("");
		setPage(1);
	};

	const createLink = (
		<Link
			href={`${WORKSPACE_PATH}/new`}
			className="inline-flex w-fit shrink-0 items-center justify-center gap-2 rounded-full bg-[#0D4D4D] px-5 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90"
		>
			<IconPlus className="h-4 w-4" />
			{t("contributeExpression")}
		</Link>
	);

	return (
		<ExpressionAccessGate>
			<main className="mx-auto flex w-full max-w-6xl flex-col gap-7 px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
				<Link
					href="/guonopedia/contribute"
					className="inline-flex w-fit items-center gap-2 text-sm font-medium text-[#0D4D4D] hover:underline"
				>
					<IconArrowLeft className="h-4 w-4" />
					{t("backToContributorHub")}
				</Link>

				<header className="relative overflow-hidden rounded-3xl bg-[#D4E8EA] p-6 sm:p-8">
					<div className="relative z-10 flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
						<div className="flex flex-col gap-3">
							<div className="flex items-center gap-3">
								<span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#0D4D4D] text-white">
									<IconMessage className="h-6 w-6" />
								</span>
								<div>
									<p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#0D4D4D]/60">
										{t("expressions")}
									</p>
									<h1 className="text-2xl font-semibold text-[#0D4D4D] sm:text-3xl">
										{t("myExpressionsTitle")}
									</h1>
								</div>
							</div>
							<p className="max-w-2xl text-sm leading-relaxed text-gray-700 sm:text-base">
								{t("myExpressionsDescription")}
							</p>
						</div>

						{createLink}
					</div>
					<div
						aria-hidden
						className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-white/40"
					/>
					<div
						aria-hidden
						className="pointer-events-none absolute -bottom-20 right-28 h-40 w-40 rounded-full bg-[#0D4D4D]/10"
					/>
				</header>

				<ExpressionsWorkspaceFilters
					kind={kind}
					status={status}
					allValue={ALL_FILTER_VALUE}
					kindOptions={kindOptions}
					statusOptions={statusOptions}
					allKindsLabel={t("expressionFilterAllKinds")}
					allStatusesLabel={t("expressionFilterAllStatuses")}
					total={total}
					from={from}
					to={to}
					hasFilters={hasFilters}
					onKindChange={(nextValue) => {
						setKind(
							nextValue === ALL_FILTER_VALUE ? "" : nextValue,
						);
						setPage(1);
					}}
					onStatusChange={(nextValue) => {
						setStatus(
							nextValue === ALL_FILTER_VALUE ? "" : nextValue,
						);
						setPage(1);
					}}
					onClear={clearFilters}
				/>

				{showInitialLoading && (
					<div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
						{Array.from({ length: 6 }).map((_, index) => (
							<div
								key={index}
								className="h-[240px] animate-pulse rounded-2xl border border-[#0D4D4D]/10 bg-[#D4E8EA]/60"
							/>
						))}
					</div>
				)}

				{!showInitialLoading && isError && (
					<div className="flex flex-col items-start gap-3 rounded-2xl border border-red-200 bg-red-50 p-5 text-sm text-red-700">
						<p>{t("loadExpressionsFailed")}</p>
						<button
							type="button"
							onClick={() => refetch()}
							className="rounded-lg bg-[#0D4D4D] px-4 py-2 text-xs font-semibold text-white"
						>
							{t("tryAgain")}
						</button>
					</div>
				)}

				{!showInitialLoading && !isError && total === 0 && (
					<ExpressionsWorkspaceEmptyState
						title={
							hasFilters
								? t("noExpressionsMatchTitle")
								: t("noExpressionsYetTitle")
						}
						description={
							hasFilters
								? t("noExpressionsMatchDescription")
								: t("noExpressionsYetDescription")
						}
						action={
							hasFilters ? (
								<button
									type="button"
									onClick={clearFilters}
									className="inline-flex items-center gap-2 rounded-full border border-[#0D4D4D]/25 px-5 py-2.5 text-sm font-semibold text-[#0D4D4D] transition-colors hover:bg-[#F2FEFF]"
								>
									{t("clearFilters")}
								</button>
							) : (
								createLink
							)
						}
					/>
				)}

				{!showInitialLoading && !isError && total > 0 && (
					<>
						<div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
							{(data?.items ?? []).map((expression) => (
								<ExpressionCard
									key={expression.id}
									expression={expression}
								/>
							))}
						</div>

						{totalPages > 1 && (
							<ExpressionsWorkspacePagination
								currentPage={currentPage}
								totalPages={totalPages}
								isFetching={isFetching}
								onPrevious={() =>
									setPage((current) =>
										Math.max(1, current - 1),
									)
								}
								onNext={() =>
									setPage((current) =>
										Math.min(totalPages, current + 1),
									)
								}
							/>
						)}
					</>
				)}
			</main>
		</ExpressionAccessGate>
	);
}
