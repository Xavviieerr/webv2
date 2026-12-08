"use client";

import { useTranslation } from "react-i18next";
import { useAppSelector } from "@/types/hooks";
import { useGetPublishedCustomQuery } from "./api";
import { isUuid } from "./utils";
import {
	CustomDetailSkeleton,
	CustomErrorState,
	CustomNotFound,
} from "./components";
import { CustomDetailView } from "./components/detail/custom-detail-view";

export default function SingleCustomFeature({ customId }: { customId: string }) {
	const { t } = useTranslation("common");
	const token = useAppSelector((state) => state.auth.token);
	const validId = isUuid(customId);

	const { data, isLoading, isError, error, refetch } =
		useGetPublishedCustomQuery(customId, {
			skip: !token || !validId,
		});

	const errorStatus =
		typeof error === "object" && error && "status" in error
			? (error as { status?: number | string }).status
			: undefined;
	const isNotFound = errorStatus === 404;
	// The public endpoint only returns approved customs; still guard in case a
	// status is present and is not approved.
	const isUnavailable = Boolean(data?.status && data.status !== "approved");

	if (!validId || isUnavailable || isNotFound) {
		return (
			<div className="mx-auto w-full max-w-6xl px-0 py-2 sm:px-2 lg:px-4">
				<CustomNotFound />
			</div>
		);
	}

	if ((!token || isLoading) && !data && !isError) {
		return (
			<div className="mx-auto w-full max-w-6xl px-0 py-2 sm:px-2 lg:px-4">
				<CustomDetailSkeleton />
			</div>
		);
	}

	if (isError) {
		return (
			<div className="mx-auto w-full max-w-6xl px-0 py-2 sm:px-2 lg:px-4">
				<CustomErrorState
					message={t("loadPublishedCustomsFailed")}
					onRetry={refetch}
				/>
			</div>
		);
	}

	if (!data) {
		return (
			<div className="mx-auto w-full max-w-6xl px-0 py-2 sm:px-2 lg:px-4">
				<CustomNotFound />
			</div>
		);
	}

	return <CustomDetailView custom={data} />;
}
