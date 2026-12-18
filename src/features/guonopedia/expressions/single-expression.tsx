"use client";

import { useState } from "react";
import { useTranslation } from "react-i18next";
import { useAppSelector } from "@/types/hooks";
import { useGetPublishedExpressionQuery } from "@/features/guonopedia/contributors/api/expressionEndpoints";
import { getExpressionLanguageFromLocale, isUuid } from "./utils";
import {
	ExpressionDetailSkeleton,
	ExpressionDetailView,
	ExpressionEmptyState,
	ExpressionErrorState,
} from "./components";

export default function SingleExpressionFeature({
	expressionId,
}: {
	expressionId: string;
}) {
	const { t, i18n } = useTranslation("common");
	const token = useAppSelector((state) => state.auth.token);
	const validId = isUuid(expressionId);

	const [requestedLanguage, setRequestedLanguage] = useState<
		string | undefined
	>(undefined);
	const language =
		requestedLanguage ?? getExpressionLanguageFromLocale(i18n.language);

	const { data, isLoading, isFetching, isError, error, refetch } =
		useGetPublishedExpressionQuery(
			{ expressionId, lang: language },
			{ skip: !token || !validId },
		);

	const errorStatus =
		typeof error === "object" && error && "status" in error
			? (error as { status?: number | string }).status
			: undefined;
	const isNotFound = errorStatus === 404;

	const wrapperClass =
		"mx-auto w-full max-w-6xl px-0 py-2 sm:px-2 lg:px-4";

	if (!validId || isNotFound) {
		return (
			<div className={wrapperClass}>
				<ExpressionEmptyState
					title={t("expressionNotFoundTitle")}
					description={t("expressionNotFoundDescription")}
				/>
			</div>
		);
	}

	if ((!token || isLoading) && !data && !isError) {
		return (
			<div className={wrapperClass}>
				<ExpressionDetailSkeleton />
			</div>
		);
	}

	if (isError) {
		return (
			<div className={wrapperClass}>
				<ExpressionErrorState
					message={t("loadExpressionsFailed")}
					onRetry={refetch}
				/>
			</div>
		);
	}

	if (!data) {
		return (
			<div className={wrapperClass}>
				<ExpressionEmptyState
					title={t("expressionNotFoundTitle")}
					description={t("expressionNotFoundDescription")}
				/>
			</div>
		);
	}

	return (
		<ExpressionDetailView
			expression={data}
			activeLanguage={data.shownLanguage ?? language}
			onLanguageChange={setRequestedLanguage}
			isSwitching={isFetching}
		/>
	);
}
