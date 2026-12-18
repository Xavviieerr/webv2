"use client";

import Link from "next/link";
import { useTranslation } from "react-i18next";
import {
	CheckCircle2,
	Clock,
} from "lucide-react";
import type { ClassApplication } from "../../types";

export function ClassApplicationSuccess({
	application,
}: {
	application: ClassApplication;
}) {
	const { t } = useTranslation("common");

	return (
		<div className="mx-auto flex w-full max-w-3xl flex-col items-center gap-4 rounded-3xl border border-[#02474F]/10 bg-[#D4E8EA] p-6 text-center sm:p-10">
			<span className="flex h-14 w-14 items-center justify-center rounded-full bg-[#02474F] text-white">
				<CheckCircle2 className="h-7 w-7" />
			</span>
			<h2 className="text-2xl font-semibold text-[#02474F] sm:text-3xl">
				{t("classSuccessTitle")}
			</h2>
			<p className="max-w-xl text-sm leading-relaxed text-[#1A4349]/80">
				{t("classSuccessDescription")}
			</p>

			{application.referenceNumber && (
				<div className="flex flex-col items-center gap-1 rounded-2xl bg-[#F2FEFF] px-6 py-4">
					<span className="text-[11px] font-bold uppercase tracking-widest text-[#1A4349]/60">
						{t("classReferenceLabel")}
					</span>
					<span className="text-2xl font-bold tracking-wide text-[#0E808D]">
						{application.referenceNumber}
					</span>
				</div>
			)}

			<p className="text-xs text-[#1A4349]/60">
				{t("classSuccessNote")}
			</p>

			<div className="flex flex-wrap items-center justify-center gap-2 text-xs font-semibold text-[#02474F]">
				<span className="inline-flex items-center gap-1.5 rounded-full bg-[#F2FEFF] px-3 py-1.5">
					<Clock className="h-3.5 w-3.5" /> {t("classFormFootnote")}
				</span>
			</div>

			<Link
				href="#pricing"
				className="mt-2 inline-flex items-center justify-center rounded-xl bg-primary px-6 py-3 text-sm font-bold text-primary-foreground transition-colors hover:bg-primary/90"
			>
				{t("seeLevelsPricing")}
			</Link>
		</div>
	);
}
