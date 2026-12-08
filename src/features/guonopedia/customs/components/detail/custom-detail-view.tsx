"use client";

import Link from "next/link";
import { useTranslation } from "react-i18next";
import { IconArrowLeft } from "@tabler/icons-react";
import { ROUTE_CUSTOMS } from "../../constants";
import { hasCustomAside } from "../../utils";
import type { CustomDetail } from "../../types";
import { CustomDetailAside } from "../shared/CustomDetailAside";
import { CustomHero } from "./custom-hero";
import { CustomSections } from "./custom-sections";

export function CustomDetailView({ custom }: { custom: CustomDetail }) {
	const { t } = useTranslation("common");
	const showAside = hasCustomAside(custom);
	const images = custom.images ?? [];

	return (
		<div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-0 py-2 sm:px-2 lg:px-4">
			<Link
				href={ROUTE_CUSTOMS}
				className="inline-flex w-fit items-center gap-2 text-sm font-medium text-[#0D4D4D] hover:underline"
			>
				<IconArrowLeft className="h-4 w-4" />
				{t("backToCustoms")}
			</Link>

			<CustomHero custom={custom} />

			<div
				className={
					showAside
						? "grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_320px]"
						: "grid grid-cols-1 gap-6"
				}
			>
				<div className="flex flex-col gap-6">
					{custom.introDescription && (
						<section className="rounded-2xl border border-[#0D4D4D]/10 bg-[#FBF5EA] p-5 sm:p-6">
							<h2 className="mb-2 text-sm font-bold uppercase tracking-[0.18em] text-[#0D4D4D]/60">
								{t("customIntroductionLabel")}
							</h2>
							<p className="whitespace-pre-line break-words text-[15px] leading-8 text-gray-700 [overflow-wrap:anywhere]">
								{custom.introDescription}
							</p>
						</section>
					)}

					<CustomSections custom={custom} />

					{images.length > 0 && (
						<section className="rounded-2xl border border-[#0D4D4D]/10 bg-white p-5 sm:p-6">
							<h2 className="mb-4 text-sm font-bold uppercase tracking-[0.18em] text-[#0D4D4D]/60">
								{t("customGalleryLabel")}
							</h2>
							<div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
								{images.map((image, index) => (
									<img
										key={`${image}-${index}`}
										src={image}
										alt=""
										className="h-32 w-full rounded-lg object-cover"
									/>
								))}
							</div>
						</section>
					)}
				</div>

				{showAside && <CustomDetailAside custom={custom} />}
			</div>
		</div>
	);
}
