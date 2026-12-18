"use client";

import type { ReactNode } from "react";

export function ExpressionDetailSection({
	title,
	children,
}: {
	title: string;
	children: ReactNode;
}) {
	return (
		<section className="flex flex-col gap-3 rounded-3xl border border-primary/10 bg-secondary-foreground/5 p-5 sm:p-7">
			<h2 className="text-sm font-bold uppercase tracking-[0.18em] text-primary/60">
				{title}
			</h2>
			{children}
		</section>
	);
}

export function ExpressionDetailFact({
	label,
	value,
}: {
	label: string;
	value: string;
}) {
	return (
		<div className="flex items-start justify-between gap-3 border-b border-primary/10 pb-2 last:border-b-0 last:pb-0">
			<span className="text-xs font-medium uppercase tracking-wide text-primary/50">
				{label}
			</span>
			<span className="min-w-0 break-words text-right text-sm text-primary [overflow-wrap:anywhere]">
				{value}
			</span>
		</div>
	);
}
