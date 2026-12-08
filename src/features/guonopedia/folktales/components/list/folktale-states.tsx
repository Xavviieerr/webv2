"use client";

import Link from "next/link";
import { useTranslation } from "react-i18next";
import {
	IconAlertTriangle,
	IconBook2,
	IconRefresh,
} from "@tabler/icons-react";
import { ROUTE_FOLKTALES } from "../../constants";

export function FolktaleListSkeleton() {
	return (
		<div className="grid w-full grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
			{Array.from({ length: 6 }).map((_, index) => (
				<div
					key={index}
					className="flex min-h-[180px] animate-pulse flex-col rounded-xl border border-[#02474F]/10 bg-[#D4E8EA]/70 px-5 py-5 sm:px-6"
				>
					<div
						className="mb-2 h-5 w-2/3 rounded"
						style={{ backgroundColor: "#8AA5A81A" }}
					/>
					<div
						className="mb-1 h-4 w-full rounded"
						style={{ backgroundColor: "#8AA5A81A" }}
					/>
					<div
						className="mb-3 h-4 w-4/5 rounded"
						style={{ backgroundColor: "#8AA5A81A" }}
					/>
					<div className="mt-auto flex gap-2">
						<div
							className="h-6 w-16 rounded-full"
							style={{ backgroundColor: "#8AA5A81A" }}
						/>
						<div
							className="h-6 w-20 rounded-full"
							style={{ backgroundColor: "#8AA5A81A" }}
						/>
					</div>
				</div>
			))}
		</div>
	);
}

export function FolktaleDetailSkeleton() {
	return (
		<div className="flex w-full animate-pulse flex-col gap-6">
			<div className="h-64 rounded-3xl bg-[#D4E8EA]" />
			<div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
				<div className="h-96 rounded-2xl bg-white" />
				<div className="h-64 rounded-2xl bg-[#D4E8EA]" />
			</div>
		</div>
	);
}

export function FolktaleEmptyState({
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
		<div className="flex flex-col items-center justify-center py-16 text-center">
			<div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[#D4E8EA]">
				<IconBook2 className="h-8 w-8 text-[#0E808D]" />
			</div>
			<h3 className="mb-2 text-lg font-semibold text-[#0D4D4D]">
				{title}
			</h3>
			<p className="mb-6 max-w-xs text-sm text-[#0D4D4D]/60">
				{description}
			</p>
			{actionHref && actionLabel && (
				<Link
					href={actionHref}
					className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-[#0E808D] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#0E808D]/90"
				>
					{actionLabel}
				</Link>
			)}
		</div>
	);
}

export function FolktaleErrorState({
	message,
	onRetry,
}: {
	message: string;
	onRetry: () => void;
}) {
	const { t } = useTranslation("common");

	return (
		<div className="flex w-full flex-col items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-5 text-sm text-red-700">
			<div className="flex items-start gap-2">
				<IconAlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
				<p>{message}</p>
			</div>
			<button
				type="button"
				onClick={onRetry}
				className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-[#0E808D] px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-[#0E808D]/90"
			>
				<IconRefresh className="h-4 w-4" />
				{t("tryAgain")}
			</button>
		</div>
	);
}

export function FolktaleNotFound() {
	const { t } = useTranslation("common");

	return (
		<div className="flex flex-col items-center gap-4 py-16 text-center">
			<div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#D4E8EA]">
				<IconBook2 className="h-8 w-8 text-[#0E808D]" />
			</div>
			<h1 className="text-lg font-semibold text-[#0D4D4D]">
				{t("folktaleNotFoundTitle")}
			</h1>
			<p className="max-w-md text-sm leading-relaxed text-[#0D4D4D]/60">
				{t("folktaleUnavailableDescription")}
			</p>
			<Link
				href={ROUTE_FOLKTALES}
				className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-[#0E808D] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#0E808D]/90"
			>
				{t("backToFolktales")}
			</Link>
		</div>
	);
}
