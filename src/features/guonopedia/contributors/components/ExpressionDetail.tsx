"use client";

import Link from "next/link";
import { useTranslation } from "react-i18next";
import {
	IconArrowLeft,
	IconLoader2,
	IconMessage,
} from "@tabler/icons-react";
import { EXPRESSION_CONTRIBUTE_PATH } from "@/features/guonopedia/expressions/constants";
import { useGetMyExpressionQuery } from "../api/expressionEndpoints";
import { ExpressionAccessGate } from "./ExpressionAccessGate";
import { ExpressionDetailContent } from "./expressionDetail/ExpressionDetailContent";

const LIST_HREF = EXPRESSION_CONTRIBUTE_PATH;

/** Route-level shell: auth gate, loading/error/not-found states, data fetch. */
export function ExpressionDetailView({
	expressionId,
}: {
	expressionId: string;
}) {
	const { t } = useTranslation("common");
	const { data, isLoading, isError, error, refetch } =
		useGetMyExpressionQuery(expressionId);

	const errorStatus =
		typeof error === "object" && error && "status" in error
			? (error as { status?: number }).status
			: undefined;
	const isNotFound = isError && errorStatus === 404;

	return (
		<ExpressionAccessGate>
			<main className="mx-auto flex w-full max-w-6xl flex-col gap-7 px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
				<Link
					href={LIST_HREF}
					className="inline-flex w-fit items-center gap-2 text-sm font-medium text-primary hover:underline"
				>
					<IconArrowLeft className="h-4 w-4" />
					{t("backToMyExpressions")}
				</Link>

				{isLoading && (
					<div className="flex items-center gap-2 py-16 text-sm text-primary/55">
						<IconLoader2 className="h-5 w-5 animate-spin" />
						{t("loading")}
					</div>
				)}

				{!isLoading && isError && !isNotFound && (
					<div className="flex flex-col items-start gap-3 rounded-2xl border border-red-200 bg-red-50 p-5 text-sm text-red-700">
						<p>{t("loadExpressionsFailed")}</p>
						<button
							type="button"
							onClick={() => refetch()}
							className="rounded-full bg-primary px-4 py-2 text-xs font-semibold text-base-yellow"
						>
							{t("tryAgain")}
						</button>
					</div>
				)}

				{!isLoading && (isNotFound || (!isError && !data)) && (
					<section className="flex flex-col items-start gap-4 rounded-2xl border border-primary/10 bg-secondary-foreground/10 p-6 sm:p-8">
						<span className="flex h-11 w-11 items-center justify-center rounded-full bg-primary text-base-yellow">
							<IconMessage className="h-5 w-5" />
						</span>
						<div className="flex flex-col gap-1.5">
							<h1 className="text-xl font-semibold text-primary">
								{t("expressionNotFoundTitle")}
							</h1>
							<p className="max-w-xl text-sm leading-relaxed text-primary/65">
								{t("expressionNotFoundDescription")}
							</p>
						</div>
						<Link
							href={LIST_HREF}
							className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-base-yellow transition-all hover:-translate-y-0.5 hover:bg-primary/90"
						>
							{t("backToMyExpressions")}
						</Link>
					</section>
				)}

				{!isLoading && !isError && data && (
					<ExpressionDetailContent expression={data} />
				)}
			</main>
		</ExpressionAccessGate>
	);
}
