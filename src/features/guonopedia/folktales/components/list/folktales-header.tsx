"use client";

import { useTranslation } from "react-i18next";
import { IconBook2 } from "@tabler/icons-react";

export function FolktalesHeader() {
	const { t } = useTranslation("common");

	return (
		<>
			<div className="mb-5 flex h-18 w-18 items-center justify-center rounded-full bg-[#02474F] text-[#F5DEB3]">
				<IconBook2 size={36} />
			</div>
			<h1 className="text-4xl font-medium text-[#02474F] max-md:text-2xl">
				{t("folktales")}
			</h1>
			<p className="mb-2 max-w-2xl pt-3 pb-2 text-lg text-[#0D4D4D]/70 max-md:text-base max-lg:text-center">
				{t("folktalesDescription")}
			</p>
		</>
	);
}
