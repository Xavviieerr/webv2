"use client";

import type { ComponentType, ReactNode } from "react";
import { IconPlus } from "@tabler/icons-react";
import { cn } from "@/lib/utils";

/**
 * Shared building blocks for the expression creation flow.
 *
 * The surfaces mirror the names directory: mint-tinted panels
 * (`bg-secondary-foreground/5`) with a soft primary border. No cream or white
 * cards, so the flow keeps the same reading rhythm as /dictionary/names.
 */
export function Panel({
	children,
	className,
}: {
	children: ReactNode;
	className?: string;
}) {
	return (
		<section
			className={cn(
				"flex flex-col gap-4 rounded-2xl border border-primary/20 bg-secondary-foreground/5 p-5 sm:p-6",
				className,
			)}
		>
			{children}
		</section>
	);
}

export function SectionHeading({
	icon: Icon,
	title,
	hint,
	badge,
}: {
	icon?: ComponentType<{ className?: string }>;
	title: string;
	hint?: string;
	badge?: string;
}) {
	return (
		<div className="flex items-start gap-3">
			{Icon && (
				<span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary text-base-yellow">
					<Icon className="h-5 w-5" />
				</span>
			)}
			<div className="flex min-w-0 flex-col gap-1">
				<div className="flex flex-wrap items-center gap-2">
					<h3 className="text-base font-semibold text-primary">
						{title}
					</h3>
					{badge && (
						<span className="rounded-xl border border-dashed border-primary/25 bg-primary/10 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.12em] text-primary/70">
							{badge}
						</span>
					)}
				</div>
				{hint && (
					<p className="text-xs leading-relaxed text-primary/60 sm:text-sm">
						{hint}
					</p>
				)}
			</div>
		</div>
	);
}

export function AddButton({
	label,
	onClick,
	className,
}: {
	label: string;
	onClick: () => void;
	className?: string;
}) {
	return (
		<button
			type="button"
			onClick={onClick}
			className={cn(
				"inline-flex w-fit items-center gap-2 rounded-full border border-dashed border-primary/30 bg-secondary-foreground/5 px-4 py-2 text-xs font-semibold text-primary transition-all hover:border-primary/60 hover:bg-secondary-foreground/10",
				className,
			)}
		>
			<span className="flex h-5 w-5 items-center justify-center rounded-full bg-primary text-base-yellow">
				<IconPlus className="h-3.5 w-3.5" />
			</span>
			{label}
		</button>
	);
}

/** Dashed index bubble used by repeatable cards (translations, examples, words). */
export function IndexBadge({ value }: { value: number | string }) {
	return (
		<span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-dashed border-primary/25 bg-primary/10 text-xs font-bold text-primary">
			{value}
		</span>
	);
}
