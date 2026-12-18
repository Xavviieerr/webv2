"use client";

import { useTranslation } from "react-i18next";
import { useGetPublishedExpressionQuery } from "@/features/guonopedia/contributors/api/expressionEndpoints";
import { getExpressionLanguageFromLocale } from "../utils";

interface ExpressionRelationTargetProps {
	expressionId: string;
	/** Text already present on the relation payload, when the API sends it. */
	text?: string | null;
	className?: string;
}

/**
 * Relation rows from the owner endpoint only carry `relatedExpressionId`.
 * Resolve the live entry's text so the UI never prints a raw UUID.
 */
export function ExpressionRelationTarget({
	expressionId,
	text,
	className,
}: ExpressionRelationTargetProps) {
	const { t, i18n } = useTranslation("common");
	const language = getExpressionLanguageFromLocale(i18n.language);
	const { data, isLoading } = useGetPublishedExpressionQuery(
		{ expressionId, lang: language },
		{ skip: Boolean(text) || !expressionId },
	);

	const label =
		text ||
		data?.text ||
		(isLoading
			? t("expressionRelationTargetLoading")
			: t("expressionRelationTargetUnavailable"));

	return <span className={className}>{label}</span>;
}
