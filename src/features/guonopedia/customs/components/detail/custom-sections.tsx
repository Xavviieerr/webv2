"use client";

import { useTranslation } from "react-i18next";
import type { CustomDetail } from "../../types";

/** Renders the custom's sections and their entries in reading order. */
export function CustomSections({ custom }: { custom: CustomDetail }) {
	const { t } = useTranslation("common");
	const sections = [...(custom.sections ?? [])].sort(
		(a, b) => a.order - b.order,
	);

	if (sections.length === 0) {
		return (
			<section className="flex flex-col gap-3 rounded-2xl border border-[#0D4D4D]/10 bg-white p-5 sm:p-7">
				<h2 className="text-sm font-bold uppercase tracking-[0.18em] text-[#0D4D4D]/60">
					{t("customSectionsLabel")}
				</h2>
				<p className="text-sm leading-relaxed text-gray-600">
					{t("customNoSections")}
				</p>
			</section>
		);
	}

	return (
		<section className="flex flex-col gap-6 rounded-2xl border border-[#0D4D4D]/10 bg-white p-5 sm:p-7">
			<h2 className="text-sm font-bold uppercase tracking-[0.18em] text-[#0D4D4D]/60">
				{t("customSectionsLabel")}
			</h2>

			{sections.map((section) => {
				const entries = [...(section.entries ?? [])].sort(
					(a, b) => a.order - b.order,
				);

				return (
					<article key={section.id} className="flex flex-col gap-4">
						<div className="flex flex-col gap-1">
							<h3 className="break-words text-xl font-semibold text-[#02474F] [overflow-wrap:anywhere]">
								{section.title}
							</h3>
							{section.overview && (
								<p className="whitespace-pre-line break-words text-sm leading-relaxed text-gray-600 [overflow-wrap:anywhere]">
									{section.overview}
								</p>
							)}
						</div>

						{entries.map((entry) => (
							<div
								key={entry.id}
								className="flex flex-col gap-3 rounded-xl border border-[#0D4D4D]/10 bg-[#F2FEFF] p-4 sm:p-5"
							>
								<h4 className="break-words text-base font-semibold text-[#0D4D4D] [overflow-wrap:anywhere]">
									{entry.title}
								</h4>
								{entry.content && (
									<p className="whitespace-pre-line break-words text-[15px] leading-8 text-gray-700 [overflow-wrap:anywhere]">
										{entry.content}
									</p>
								)}
								{(entry.photos?.length ?? 0) > 0 && (
									<div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
										{entry.photos?.map((photo, index) => (
											<img
												key={`${photo}-${index}`}
												src={photo}
												alt=""
												className="h-32 w-full rounded-lg object-cover"
											/>
										))}
									</div>
								)}
							</div>
						))}
					</article>
				);
			})}
		</section>
	);
}
