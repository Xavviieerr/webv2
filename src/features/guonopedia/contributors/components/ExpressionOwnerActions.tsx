"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useTranslation } from "react-i18next";
import toast from "react-hot-toast";
import {
	IconAlertTriangle,
	IconEdit,
	IconInfoCircle,
	IconLoader2,
	IconSend,
	IconTrash,
} from "@tabler/icons-react";
import { useDeleteExpressionMutation } from "../api/expressionEndpoints";
import { EXPRESSION_CONTRIBUTE_PATH } from "@/features/guonopedia/expressions/constants";
import type { ExpressionDetail } from "@/features/guonopedia/expressions/types";

const LIST_HREF = EXPRESSION_CONTRIBUTE_PATH;

function readErrorMessage(error: unknown, fallback: string): string {
	const message = (error as { data?: { message?: string | string[] } })?.data
		?.message;
	const readable = Array.isArray(message) ? message[0] : message;
	return readable ?? fallback;
}

/**
 * Owner-only lifecycle controls. Editing and deleting are limited to drafts.
 * Submission stays disabled until the backend exposes a contributor theme
 * catalog, because every submit requires at least one active theme.
 */
export function ExpressionOwnerActions({
	expression,
}: {
	expression: ExpressionDetail;
}) {
	const { t } = useTranslation("common");
	const router = useRouter();
	const [confirmingDelete, setConfirmingDelete] = useState(false);
	const [deleteExpression, { isLoading: isDeleting }] =
		useDeleteExpressionMutation();

	const isDraft = expression.status === "draft";

	if (!isDraft) return null;

	const handleDelete = async () => {
		try {
			await deleteExpression(expression.id).unwrap();
			toast.success(t("expressionDeleted"));
			router.push(LIST_HREF);
		} catch (error) {
			toast.error(readErrorMessage(error, t("expressionActionFailed")));
			setConfirmingDelete(false);
		}
	};

	return (
		<section className="flex flex-col gap-4 rounded-2xl border border-[#0D4D4D]/10 bg-[#F2FEFF] p-5">
			<div className="flex flex-wrap items-center justify-between gap-3">
				<div className="flex flex-col gap-0.5">
					<h2 className="text-sm font-bold uppercase tracking-[0.16em] text-[#0D4D4D]/60">
						{t("manageExpression")}
					</h2>
					<p className="text-xs text-[#0D4D4D]/60">
						{t("expressionDraftManageHint")}
					</p>
				</div>

				<div className="flex flex-wrap items-center gap-2">
					<Link
						href={`${LIST_HREF}/${expression.id}/edit`}
						className="inline-flex items-center gap-2 rounded-full border border-[#0D4D4D]/20 bg-white px-4 py-2 text-xs font-semibold text-[#0D4D4D] transition-colors hover:border-[#0D4D4D]/40"
					>
						<IconEdit className="h-4 w-4" />
						{t("editExpression")}
					</Link>
					<button
						type="button"
						disabled
						title={t("expressionSubmitDisabledHint")}
						className="inline-flex cursor-not-allowed items-center gap-2 rounded-full bg-[#0D4D4D]/40 px-4 py-2 text-xs font-semibold text-white"
					>
						<IconSend className="h-4 w-4" />
						{t("submitForReview")}
					</button>
					<button
						type="button"
						onClick={() => setConfirmingDelete(true)}
						className="inline-flex items-center gap-2 rounded-full border border-red-200 bg-white px-4 py-2 text-xs font-semibold text-red-600 transition-colors hover:bg-red-50"
					>
						<IconTrash className="h-4 w-4" />
						{t("deleteExpression")}
					</button>
				</div>
			</div>

			<p className="flex items-start gap-1.5 text-xs leading-relaxed text-[#0D4D4D]/60">
				<IconInfoCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
				{t("expressionSubmitDisabledHint")}
			</p>

			{confirmingDelete && (
				<div className="flex flex-col gap-3 rounded-xl border border-red-200 bg-red-50 p-4 sm:flex-row sm:items-center sm:justify-between">
					<div className="flex items-start gap-2 text-sm text-red-800">
						<IconAlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
						<div className="flex flex-col gap-0.5">
							<p className="font-semibold">
								{t("deleteDraftConfirmTitle")}
							</p>
							<p className="text-xs leading-relaxed">
								{t("deleteDraftConfirmDescription")}
							</p>
						</div>
					</div>
					<div className="flex shrink-0 items-center gap-2">
						<button
							type="button"
							onClick={() => setConfirmingDelete(false)}
							disabled={isDeleting}
							className="rounded-full border border-red-200 bg-white px-4 py-2 text-xs font-semibold text-red-700 disabled:opacity-60"
						>
							{t("cancel")}
						</button>
						<button
							type="button"
							onClick={handleDelete}
							disabled={isDeleting}
							className="inline-flex items-center gap-2 rounded-full bg-red-600 px-4 py-2 text-xs font-semibold text-white disabled:opacity-60"
						>
							{isDeleting && (
								<IconLoader2 className="h-4 w-4 animate-spin" />
							)}
							{t("confirmDelete")}
						</button>
					</div>
				</div>
			)}
		</section>
	);
}
