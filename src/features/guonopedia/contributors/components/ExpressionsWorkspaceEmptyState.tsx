"use client";

import type { ReactNode } from "react";
import { IconSearch } from "@tabler/icons-react";

export function ExpressionsWorkspaceEmptyState({
	title,
	description,
	action,
}: {
	title: string;
	description: string;
	action: ReactNode;
}) {
	return (
		<section className="flex flex-col items-start gap-4 rounded-2xl border border-[#0D4D4D]/10 bg-[#D4E8EA] p-6 sm:p-8">
			<span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white text-[#0D4D4D]">
				<IconSearch className="h-5 w-5" />
			</span>
			<div className="flex flex-col gap-1.5">
				<h2 className="text-lg font-semibold text-[#0D4D4D]">{title}</h2>
				<p className="max-w-xl text-sm leading-relaxed text-gray-600">
					{description}
				</p>
			</div>
			{action}
		</section>
	);
}
