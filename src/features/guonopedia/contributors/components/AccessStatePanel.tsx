"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { IconArrowRight } from "@tabler/icons-react";

interface AccessStatePanelProps {
	icon: ReactNode;
	title: string;
	description: string;
	actionHref?: string;
	actionLabel?: string;
}

/**
 * Shared state card for contributor access screens: signed out, not applied,
 * pending review, rejected and suspended all use the same surface.
 */
export function AccessStatePanel({
	icon,
	title,
	description,
	actionHref,
	actionLabel,
}: AccessStatePanelProps) {
	return (
		<section className="flex flex-col items-start gap-3 rounded-3xl border border-primary/20 bg-secondary-foreground/5 p-6">
			<span className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-base-yellow">
				{icon}
			</span>
			<h2 className="text-lg font-semibold text-primary">{title}</h2>
			<p className="max-w-xl text-sm leading-relaxed text-primary/70">
				{description}
			</p>
			{actionHref && actionLabel && (
				<Link
					href={actionHref}
					className="mt-1 inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-base-yellow transition-all hover:-translate-y-0.5 hover:bg-primary/90"
				>
					{actionLabel}
					<IconArrowRight className="h-4 w-4" />
				</Link>
			)}
		</section>
	);
}
