"use client";

import { useTranslation } from "react-i18next";
import { IconMessage } from "@tabler/icons-react";

export function ExpressionsHeader() {
	const { t } = useTranslation("common");

	return (
		<>
			<div className="mb-5 flex h-18 w-18 items-center justify-center rounded-full bg-primary text-base-yellow">
				<IconMessage size={36} />
			</div>
			<h1 className="text-4xl font-medium text-primary max-md:text-2xl">
				{t("expressions")}
			</h1>
			<p className="mx-auto mb-2 max-w-2xl pt-3 pb-2 text-center text-lg text-primary/70 max-md:text-base">
				{t("expressionsReaderDescription")}
			</p>
		</>
	);
}
