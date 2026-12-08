"use client";

import Link from "next/link";
import { useTranslation } from "react-i18next";
import { IconArrowLeft } from "@tabler/icons-react";
import { ROUTE_FOLKTALES } from "../../constants";
import { hasFolktaleAside } from "../../utils";
import type { FolktaleDetail } from "../../types";
import { FolktaleDetailAside } from "../shared/FolktaleDetailAside";
import { FolktaleSceneRenderer } from "../shared/FolktaleSceneRenderer";
import { FolktaleHero } from "./folktale-hero";

export function FolktaleDetailView({ folktale }: { folktale: FolktaleDetail }) {
	const { t } = useTranslation("common");
	const showAside = hasFolktaleAside(folktale);

	return (
		<div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-0 py-2 sm:px-2 lg:px-4">
			<Link
				href={ROUTE_FOLKTALES}
				className="inline-flex w-fit items-center gap-2 text-sm font-medium text-[#0D4D4D] hover:underline"
			>
				<IconArrowLeft className="h-4 w-4" />
				{t("backToFolktales")}
			</Link>

			<FolktaleHero folktale={folktale} />

			<div
				className={
					showAside
						? "grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_320px]"
						: "grid grid-cols-1 gap-6"
				}
			>
				<section className="flex flex-col gap-4 rounded-2xl border border-[#0D4D4D]/10 bg-white p-5 sm:p-7">
					<h2 className="text-sm font-bold uppercase tracking-[0.18em] text-[#0D4D4D]/60">
						{t("storyLabel")}
					</h2>
					<FolktaleSceneRenderer
						body={folktale.body}
						illustrations={folktale.illustrations}
					/>
				</section>

				{showAside && <FolktaleDetailAside folktale={folktale} />}
			</div>
		</div>
	);
}
