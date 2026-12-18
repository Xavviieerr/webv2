"use client";

import { useState, type FormEvent } from "react";
import { useTranslation } from "react-i18next";
import { CheckCircle2, Clock, Loader2, Search } from "lucide-react";
import { cn } from "@/lib/utils";
import { useLazyGetClassApplicationByReferenceQuery } from "../api/classApplicationEndpoints";
import { PACKAGE_OPTIONS } from "../constants/options";

const STATUS_LABEL_KEYS: Record<string, string> = {
	pending: "classStatusPending",
	reviewed: "classStatusReviewed",
	contacted: "classStatusContacted",
	scheduled: "classStatusScheduled",
	matched: "classStatusMatched",
	accepted: "classStatusAccepted",
	completed: "classStatusCompleted",
	rejected: "classStatusRejected",
	cancelled: "classStatusCancelled",
};

function humanizeStatus(status: string): string {
	return status
		.replace(/[_-]+/g, " ")
		.replace(/\b\w/g, (letter) => letter.toUpperCase());
}

function getStatusTone(status: string | undefined): string {
	switch (status?.toLowerCase()) {
		case "rejected":
		case "cancelled":
			return "bg-red-50 text-red-700";
		case "accepted":
		case "completed":
		case "matched":
			return "bg-emerald-50 text-emerald-700";
		default:
			return "bg-[#F2FEFF] text-[#02474F]";
	}
}

export function ApplicationReferenceLookup({
	initialReference,
	compact = false,
	className,
}: {
	initialReference?: string;
	/** Narrow sidebar layout: stacked form and single-column result details. */
	compact?: boolean;
	className?: string;
}) {
	const { t, i18n } = useTranslation("common");
	const [reference, setReference] = useState(initialReference ?? "");
	const [submittedReference, setSubmittedReference] = useState("");
	const [lookup, { data, isFetching, isError, error }] =
		useLazyGetClassApplicationByReferenceQuery();

	const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
		event.preventDefault();
		const value = reference.trim();
		if (!value) return;
		setSubmittedReference(value);
		try {
			await lookup(value).unwrap();
		} catch {
			// Rendered from the query state below.
		}
	};

	const status = data?.status?.toLowerCase();
	const statusLabel = status
		? STATUS_LABEL_KEYS[status]
			? t(STATUS_LABEL_KEYS[status])
			: humanizeStatus(status)
		: t("classStatusPending");
	const packageOption = PACKAGE_OPTIONS.find(
		(option) => option.value === data?.packageInterest,
	);
	const submittedDate = data?.createdAt ? new Date(data.createdAt) : null;
	const formattedDate =
		submittedDate && !Number.isNaN(submittedDate.getTime())
			? new Intl.DateTimeFormat(i18n.language || undefined, {
					dateStyle: "medium",
				}).format(submittedDate)
			: null;
	const errorStatus = (error as { status?: number | string } | undefined)
		?.status;
	const notFound = errorStatus === 404;

	return (
		<section
			className={cn(
				"flex flex-col gap-4 rounded-3xl border border-[#02474F]/10 bg-[#D4E8EA]",
				compact ? "p-5" : "p-5 sm:p-8",
				className,
			)}
		>
			<div className="flex flex-col gap-2">
				<h2
					className={cn(
						"font-semibold text-[#02474F]",
						compact ? "text-lg" : "text-xl sm:text-2xl",
					)}
				>
					{t("classLookupTitle")}
				</h2>
				<p
					className={cn(
						"text-[#1A4349]/70",
						compact ? "text-xs" : "max-w-2xl text-sm",
					)}
				>
					{t("classLookupDescription")}
				</p>
			</div>

			<form
				onSubmit={handleSubmit}
				className={cn(
					"flex flex-col gap-3",
					!compact && "sm:flex-row sm:items-end",
				)}
			>
				<div className="flex flex-1 flex-col gap-1.5">
					<label
						htmlFor="class-reference-lookup"
						className="text-sm font-semibold text-[#02474F]"
					>
						{t("classLookupLabel")}
					</label>
					<input
						id="class-reference-lookup"
						value={reference}
						onChange={(event) => setReference(event.target.value)}
						placeholder={t("classLookupPlaceholder")}
						autoComplete="off"
						className="w-full rounded-xl border-2 border-[#02474F]/15 bg-white px-3 py-2.5 text-sm text-[#02474F] outline-none transition-colors placeholder:text-[#1A4349]/40 focus:border-[#41A3AD]"
					/>
				</div>
				<button
					type="submit"
					disabled={!reference.trim() || isFetching}
					className={cn(
						"inline-flex items-center justify-center gap-2 rounded-xl bg-[#02474F] px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-[#02474F]/90 disabled:cursor-not-allowed disabled:opacity-50",
						compact && "w-full",
					)}
				>
					{isFetching ? (
						<Loader2 className="h-4 w-4 animate-spin" />
					) : (
						<Search className="h-4 w-4" />
					)}
					{t("classLookupAction")}
				</button>
			</form>

			{isFetching && (
				<div className="flex items-center gap-2 rounded-xl bg-white/70 px-4 py-3 text-sm text-[#02474F]">
					<Loader2 className="h-4 w-4 animate-spin text-[#0E808D]" />
					{t("classLookupLoading")}
				</div>
			)}

			{!isFetching && submittedReference && isError && (
				<div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
					{notFound ? t("classLookupNotFound") : t("classLookupFailed")}
				</div>
			)}

			{!isFetching && data && (
				<div className="flex flex-col gap-4 rounded-2xl border border-[#02474F]/10 bg-white/75 p-4 sm:p-5">
					<div className="flex flex-wrap items-center justify-between gap-3">
						<div className="flex flex-col gap-0.5">
							<span className="text-[11px] font-bold uppercase tracking-widest text-[#1A4349]/55">
								{t("classLookupLabel")}
							</span>
							<span className="text-lg font-bold tracking-wide text-[#02474F]">
								{data.referenceNumber || submittedReference}
							</span>
						</div>
						<span
							className={cn(
								"inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold",
								getStatusTone(status),
							)}
						>
							{status === "completed" || status === "accepted" ? (
								<CheckCircle2 className="h-3.5 w-3.5" />
							) : (
								<Clock className="h-3.5 w-3.5" />
							)}
							{statusLabel}
						</span>
					</div>

					<div
						className={cn(
							"grid grid-cols-1 gap-3 border-t border-[#02474F]/10 pt-4",
							!compact && "sm:grid-cols-3",
						)}
					>
						{data.fullName && (
							<div className="flex flex-col gap-0.5">
								<span className="text-[11px] font-semibold uppercase tracking-wide text-[#1A4349]/55">
									{t("classLookupNameLabel")}
								</span>
								<span className="text-sm font-medium text-[#02474F]">
									{data.fullName}
								</span>
							</div>
						)}
						{packageOption && (
							<div className="flex flex-col gap-0.5">
								<span className="text-[11px] font-semibold uppercase tracking-wide text-[#1A4349]/55">
									{t("classLookupPackageLabel")}
								</span>
								<span className="text-sm font-medium text-[#02474F]">
									{t(packageOption.labelKey)}
								</span>
							</div>
						)}
						{formattedDate && (
							<div className="flex flex-col gap-0.5">
								<span className="text-[11px] font-semibold uppercase tracking-wide text-[#1A4349]/55">
									{t("classLookupSubmittedLabel")}
								</span>
								<span className="text-sm font-medium text-[#02474F]">
									{formattedDate}
								</span>
							</div>
						)}
					</div>
				</div>
			)}
		</section>
	);
}
