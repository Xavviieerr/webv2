"use client";

import Link from "next/link";
import { useTranslation } from "react-i18next";
import { IconSparkles } from "@tabler/icons-react";
import { cn } from "@/lib/utils";
import {
	getScopeDefinition,
	isContributorScope,
	isScopeContributionAvailable,
} from "../constants/scopes";
import type { ContributorScope } from "../types";

interface ScopeContributeButtonProps {
	scope: ContributorScope | string;
	className?: string;
}

/**
 * Entry point shown on Guọnọpedia reader pages. It always points at the
 * scope's contributor page, which owns the apply/status/workspace states.
 * Unknown or non-contribution scopes render nothing so pages that are not
 * open for contributions never show a dead CTA.
 */
export function ScopeContributeButton({
	scope,
	className,
}: ScopeContributeButtonProps) {
	const { t } = useTranslation("common");

	if (!isContributorScope(scope)) return null;

	const definition = getScopeDefinition(scope);
	if (!isScopeContributionAvailable(definition)) return null;

	return (
		<Link
			href={`/guonopedia/contribute/${scope}`}
			className={cn(
				"inline-flex w-fit items-center gap-2 rounded-full bg-[#0D4D4D] px-5 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0D4D4D]/40",
				className,
			)}
		>
			<IconSparkles className="h-4 w-4" />
			{t("contributeToScope", { scope: t(definition.labelKey) })}
		</Link>
	);
}
