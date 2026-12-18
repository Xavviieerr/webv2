"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useTranslation } from "react-i18next";
import toast from "react-hot-toast";
import {
	IconAlertTriangle,
	IconEdit,
	IconExternalLink,
	IconInfoCircle,
	IconLoader2,
	IconSend,
	IconTrash,
	IconArrowBackUp,
} from "@tabler/icons-react";
import {
	useDeleteExpressionMutation,
	useSubmitExpressionMutation,
	useWithdrawExpressionMutation,
} from "../api/expressionEndpoints";
import {
	EXPRESSION_CONTRIBUTE_PATH,
	ROUTE_EXPRESSIONS,
} from "@/features/guonopedia/expressions/constants";
import { hasEnglishExpressionTranslation } from "@/features/guonopedia/expressions/utils";
import type { ExpressionDetail } from "@/features/guonopedia/expressions/types";

const LIST_HREF = EXPRESSION_CONTRIBUTE_PATH;

function readErrorMessage(error: unknown, fallback: string): string {
	const message = (error as { data?: { message?: string | string[] } })?.data
		?.message;
	const readable = Array.isArray(message) ? message[0] : message;
	return readable ?? fallback;
}

/**
 * Owner-only lifecycle controls.
 *
 * - draft: edit, submit (when review requirements are met), delete
 * - rejected: edit and resubmit, with the reviewer note shown elsewhere
 * - pending: withdraw so it becomes editable again
 * - approved: read-only, with a link to the public reader entry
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
	const [submitExpression, { isLoading: isSubmitting }] =
		useSubmitExpressionMutation();
	const [withdrawExpression, { isLoading: isWithdrawing }] =
		useWithdrawExpressionMutation();

	const status = expression.status;
	const isDraft = status === "draft";
	const isRejected = status === "rejected";
	const isPending = status === "pending";
	const isApproved = status === "approved";

	const hasEnglish = hasEnglishExpressionTranslation(
		expression.translations,
	);
	const hasActiveTheme = (expression.themes ?? []).some(
		(theme) => theme.isActive !== false,
	);
	const isReady = hasEnglish && hasActiveTheme;
	const isBusy = isSubmitting || isWithdrawing || isDeleting;

	if (!isDraft && !isRejected && !isPending && !isApproved) return null;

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

	const handleSubmit = async () => {
		try {
			await submitExpression(expression.id).unwrap();
			toast.success(t("expressionSubmitted"));
		} catch (error) {
			toast.error(readErrorMessage(error, t("expressionActionFailed")));
		}
	};

	const handleWithdraw = async () => {
		try {
			await withdrawExpression(expression.id).unwrap();
			toast.success(t("expressionWithdrawn"));
		} catch (error) {
			toast.error(readErrorMessage(error, t("expressionActionFailed")));
		}
	};

	return (
		<section className="flex flex-col gap-4 rounded-2xl border border-primary/20 bg-secondary-foreground/5 p-5">
			<div className="flex flex-wrap items-center justify-between gap-3">
				<div className="flex flex-col gap-0.5">
					<h2 className="text-sm font-bold uppercase tracking-[0.16em] text-primary/60">
						{t("manageExpression")}
					</h2>
					<p className="text-xs text-primary/60">
						{isApproved
							? t("expressionApprovedManageHint")
							: isPending
								? t("expressionPendingManageHint")
								: isRejected
									? t("expressionRejectedManageHint")
									: t("expressionDraftManageHint")}
					</p>
				</div>

				<div className="flex flex-wrap items-center gap-2">
					{(isDraft || isRejected) && (
						<Link
							href={`${LIST_HREF}/${expression.id}/edit`}
							className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-secondary-foreground/5 px-4 py-2 text-xs font-semibold text-primary transition-colors hover:border-primary/40 hover:bg-secondary-foreground/10"
						>
							<IconEdit className="h-4 w-4" />
							{t("editExpression")}
						</Link>
					)}

					{(isDraft || isRejected) && (
						<button
							type="button"
							onClick={handleSubmit}
							disabled={!isReady || isBusy}
							title={
								isReady
									? undefined
									: t("expressionSubmitRequirementsHint")
							}
							className="inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2 text-xs font-semibold text-base-yellow transition-all hover:-translate-y-0.5 hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-40"
						>
							{isSubmitting ? (
								<IconLoader2 className="h-4 w-4 animate-spin" />
							) : (
								<IconSend className="h-4 w-4" />
							)}
							{isRejected
								? t("expressionResubmit")
								: t("submitForReview")}
						</button>
					)}

					{isPending && (
						<button
							type="button"
							onClick={handleWithdraw}
							disabled={isBusy}
							className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-secondary-foreground/5 px-4 py-2 text-xs font-semibold text-primary transition-colors hover:border-primary/40 hover:bg-secondary-foreground/10 disabled:opacity-50"
						>
							{isWithdrawing ? (
								<IconLoader2 className="h-4 w-4 animate-spin" />
							) : (
								<IconArrowBackUp className="h-4 w-4" />
							)}
							{t("expressionWithdraw")}
						</button>
					)}

					{isApproved && (
						<Link
							href={`${ROUTE_EXPRESSIONS}/${expression.id}`}
							className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-secondary-foreground/5 px-4 py-2 text-xs font-semibold text-primary transition-colors hover:border-primary/40 hover:bg-secondary-foreground/10"
						>
							<IconExternalLink className="h-4 w-4" />
							{t("expressionViewPublished")}
						</Link>
					)}

					{isDraft && (
						<button
							type="button"
							onClick={() => setConfirmingDelete(true)}
							disabled={isBusy}
							className="inline-flex items-center gap-2 rounded-full border border-red-200 bg-red-50 px-4 py-2 text-xs font-semibold text-red-600 transition-colors hover:bg-red-100 disabled:opacity-50"
						>
							<IconTrash className="h-4 w-4" />
							{t("deleteExpression")}
						</button>
					)}
				</div>
			</div>

			{(isDraft || isRejected) && !isReady && (
				<div className="flex flex-col gap-1.5 rounded-xl border border-primary/20 bg-secondary-foreground/10 px-4 py-3 text-xs leading-relaxed text-primary/75">
					<span className="flex items-center gap-1.5 font-semibold">
						<IconInfoCircle className="h-3.5 w-3.5 shrink-0" />
						{t("expressionSubmitRequirementsTitle")}
					</span>
					<ul className="flex flex-col gap-1 pl-5">
						{!hasEnglish && (
							<li className="list-disc">
								{t("expressionReadinessEnglish")}
							</li>
						)}
						{!hasActiveTheme && (
							<li className="list-disc">
								{t("expressionReadinessTheme")}
							</li>
						)}
					</ul>
				</div>
			)}

			{isPending && (
				<p className="flex items-start gap-1.5 text-xs leading-relaxed text-primary/60">
					<IconInfoCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
					{t("expressionPendingManageHint")}
				</p>
			)}

			{isApproved && (
				<p className="flex items-start gap-1.5 text-xs leading-relaxed text-primary/60">
					<IconInfoCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
					{t("expressionApprovedManageHint")}
				</p>
			)}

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
							className="rounded-full border border-red-200 bg-red-50 px-4 py-2 text-xs font-semibold text-red-700 disabled:opacity-60"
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
