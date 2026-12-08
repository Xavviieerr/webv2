"use client";

import { useTranslation } from "react-i18next";
import { useAppSelector } from "@/types/hooks";
import { useGetPublishedFolktaleQuery } from "./api";
import { isUuid } from "./utils";
import {
	FolktaleDetailSkeleton,
	FolktaleErrorState,
	FolktaleNotFound,
} from "./components";
import { FolktaleDetailView } from "./components/detail/folktale-detail-view";

export default function SingleFolktaleFeature({
	folktaleId,
}: {
	folktaleId: string;
}) {
	const { t } = useTranslation("common");
	const token = useAppSelector((state) => state.auth.token);
	const validId = isUuid(folktaleId);

	const { data, isLoading, isError, error, refetch } =
		useGetPublishedFolktaleQuery(folktaleId, {
			skip: !token || !validId,
		});

	const errorStatus =
		typeof error === "object" && error && "status" in error
			? (error as { status?: number | string }).status
			: undefined;
	const isNotFound = errorStatus === 404;
	// The public detail endpoint only returns published folktales and omits
	// `status`. Only reject when a status is present and is not approved.
	const isUnavailable = Boolean(data?.status && data.status !== "approved");

	if (!validId || isUnavailable || isNotFound) {
		return (
			<div className="mx-auto w-full max-w-6xl px-0 py-2 sm:px-2 lg:px-4">
				<FolktaleNotFound />
			</div>
		);
	}

	if ((!token || isLoading) && !data && !isError) {
		return (
			<div className="mx-auto w-full max-w-6xl px-0 py-2 sm:px-2 lg:px-4">
				<FolktaleDetailSkeleton />
			</div>
		);
	}

	if (isError) {
		return (
			<div className="mx-auto w-full max-w-6xl px-0 py-2 sm:px-2 lg:px-4">
				<FolktaleErrorState
					message={t("loadPublishedFolktalesFailed")}
					onRetry={refetch}
				/>
			</div>
		);
	}

	if (!data) {
		return (
			<div className="mx-auto w-full max-w-6xl px-0 py-2 sm:px-2 lg:px-4">
				<FolktaleNotFound />
			</div>
		);
	}

	return <FolktaleDetailView folktale={data} />;
}
