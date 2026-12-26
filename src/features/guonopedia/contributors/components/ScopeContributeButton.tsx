"use client";

import { useTranslation } from "react-i18next";
import { ComingSoonLabel } from "@/components/coming-soon/ComingSoonLabel";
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
 * Entry point shown on Guọnọpedia reader pages. Contributions are paused for
 * now, so the control is informational and does not link to a workspace.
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
		<ComingSoonLabel
			actionLabel={t("contributeToScope", { scope: t(definition.labelKey) })}
			actionClassName="normal-case tracking-normal"
			teaser={t("scopeComingSoonDescription")}
			className={cn(
				"rounded-full border-transparent bg-[#0D4D4D] px-5 py-2.5 text-sm font-semibold normal-case tracking-normal text-white opacity-80 focus-visible:ring-[#0D4D4D]/40",
				className,
			)}
		/>
	);
}
