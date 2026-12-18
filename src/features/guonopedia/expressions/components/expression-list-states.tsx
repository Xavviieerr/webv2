"use client";

import Link from "next/link";
import { useTranslation } from "react-i18next";
import { IconAlertTriangle, IconRefresh } from "@tabler/icons-react";

export function ExpressionListSkeleton() {
	return (
		<div className="grid w-full grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
			{Array.from({ length: 6 }).map((_, index) => (
				<div
					key={index}
					className="flex min-h-[150px] animate-pulse flex-col rounded-2xl border border-[#02474F]/10 bg-[#D4E8EA]/70 px-5 py-5"
				>
					<div className="mb-3 h-5 w-3/4 rounded bg-[#8AA5A8]/20" />
					<div className="mb-2 h-4 w-full rounded bg-[#8AA5A8]/15" />
					<div className="mb-4 h-4 w-2/3 rounded bg-[#8AA5A8]/15" />
					<div className="mt-auto h-6 w-20 rounded-full bg-[#8AA5A8]/20" />
				</div>
			))}
		</div>
	);
}

export function ExpressionDetailSkeleton() {
	return (
		<div className="flex w-full flex-col gap-6">
			<div className="h-4 w-36 animate-pulse rounded bg-[#8AA5A8]/20" />
			<div className="min-h-[210px] animate-pulse rounded-3xl bg-[#D4E8EA]" />
			<div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
				<div className="flex flex-col gap-4">
					<div className="h-36 animate-pulse rounded-2xl bg-[#D4E8EA]/70" />
					<div className="h-36 animate-pulse rounded-2xl bg-[#D4E8EA]/70" />
				</div>
				<div className="h-56 animate-pulse rounded-2xl bg-[#D4E8EA]/70" />
			</div>
		</div>
	);
}

export function ExpressionErrorState({
	message,
	onRetry,
}: {
	message: string;
	onRetry: () => void;
}) {
	const { t } = useTranslation("common");

	return (
		<div className="flex w-full flex-col items-center gap-4 rounded-2xl border border-red-200 bg-red-50 px-6 py-12 text-center">
			<IconAlertTriangle className="h-8 w-8 text-red-500" />
			<p className="text-sm text-red-700">{message}</p>
			<button
				type="button"
				onClick={onRetry}
				className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-base-yellow transition-all hover:-translate-y-0.5 hover:bg-primary/90"
			>
				<IconRefresh className="h-4 w-4" />
				{t("tryAgain")}
			</button>
		</div>
	);
}

export function ExpressionEmptyState({
	title,
	description,
	actionHref,
	actionLabel,
}: {
	title: string;
	description: string;
	actionHref?: string;
	actionLabel?: string;
}) {
	return (
		<div className="flex w-full flex-col items-center gap-4 rounded-2xl border border-dashed border-[#02474F]/20 bg-[#F2FEFF] px-6 py-14 text-center">
			<div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary text-base-yellow">
				<svg
					viewBox="0 0 24 24"
					fill="none"
					stroke="currentColor"
					strokeWidth={1.6}
					className="h-6 w-6"
					aria-hidden
				>
					<path
						strokeLinecap="round"
						strokeLinejoin="round"
						d="M8 10h8M8 14h5M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
					/>
				</svg>
			</div>
			<h2 className="text-lg font-semibold text-primary">{title}</h2>
			<p className="max-w-xl text-sm leading-relaxed text-primary/60">
				{description}
			</p>
			{actionHref && actionLabel && (
				<Link
					href={actionHref}
					className="rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-base-yellow transition-all hover:-translate-y-0.5 hover:bg-primary/90"
				>
					{actionLabel}
				</Link>
			)}
		</div>
	);
}

export function ExpressionPagination({
	currentPage,
	totalPages,
	onPageChange,
}: {
	currentPage: number;
	totalPages: number;
	onPageChange: (page: number) => void;
}) {
	const { t } = useTranslation("common");

	if (totalPages <= 1) return null;

	return (
		<div className="flex items-center justify-center gap-3 py-8">
			<button
				type="button"
				onClick={() => onPageChange(currentPage - 1)}
				disabled={currentPage <= 1}
				className="flex cursor-pointer items-center gap-1 rounded-lg border border-dashed border-primary/25 bg-secondary-foreground/5 px-4 py-2 text-sm font-medium text-primary transition-colors hover:bg-secondary-foreground/10 disabled:cursor-not-allowed disabled:opacity-40"
			>
				{t("previous")}
			</button>
			<span className="px-2 text-sm text-primary/70">
				{t("pageOfPages", { page: currentPage, totalPages })}
			</span>
			<button
				type="button"
				onClick={() => onPageChange(currentPage + 1)}
				disabled={currentPage >= totalPages}
				className="flex cursor-pointer items-center gap-1 rounded-lg border border-dashed border-primary/25 bg-secondary-foreground/5 px-4 py-2 text-sm font-medium text-primary transition-colors hover:bg-secondary-foreground/10 disabled:cursor-not-allowed disabled:opacity-40"
			>
				{t("next")}
			</button>
		</div>
	);
}
