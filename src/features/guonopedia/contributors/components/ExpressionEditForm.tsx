"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useTranslation } from "react-i18next";
import toast from "react-hot-toast";
import { IconArrowLeft, IconLoader2 } from "@tabler/icons-react";
import { useGetMyExpressionQuery } from "../api/expressionEndpoints";
import { EXPRESSION_CONTRIBUTE_PATH } from "@/features/guonopedia/expressions/constants";
import {
	formStateFromExpression,
	REVIEW_STEP,
} from "../expressionForm/types";
import { useExpressionDraft } from "../expressionForm/useExpressionDraft";
import {
	ExpressionEditorError,
	useExpressionEditor,
} from "../expressionForm/useExpressionEditor";
import type { ExpressionDetail } from "@/features/guonopedia/expressions/types";
import { ExpressionAccessGate } from "./ExpressionAccessGate";
import { ExpressionFormShell } from "./expressionForm/ExpressionFormShell";

const LIST_HREF = EXPRESSION_CONTRIBUTE_PATH;

function readErrorMessage(error: unknown, fallback: string): string {
	const message = (error as { data?: { message?: string | string[] } })?.data
		?.message;
	const readable = Array.isArray(message) ? message[0] : message;
	return readable ?? fallback;
}

export function ExpressionEditForm({
	expressionId,
}: {
	expressionId: string;
}) {
	const { t } = useTranslation("common");
	const { data, isLoading, isError, refetch } =
		useGetMyExpressionQuery(expressionId);

	return (
		<ExpressionAccessGate>
			{isLoading && (
				<main className="mx-auto flex w-full max-w-5xl items-center gap-2 px-4 py-16 text-sm text-gray-500">
					<IconLoader2 className="h-5 w-5 animate-spin" />
					{t("loading")}
				</main>
			)}

			{!isLoading && isError && (
				<main className="mx-auto flex w-full max-w-5xl flex-col items-start gap-3 px-4 py-16 text-sm">
					<p className="text-red-700">{t("loadExpressionsFailed")}</p>
					<button
						type="button"
						onClick={() => refetch()}
						className="rounded-lg bg-[#0D4D4D] px-4 py-2 text-xs font-semibold text-white"
					>
						{t("tryAgain")}
					</button>
				</main>
			)}

			{!isLoading && !isError && data && data.status !== "draft" && data.status !== "rejected" && (
				<main className="mx-auto flex w-full max-w-3xl flex-col gap-4 px-4 py-16">
					<Link
						href={`${LIST_HREF}/${data.id}`}
						className="inline-flex w-fit items-center gap-2 text-sm font-medium text-[#0D4D4D] hover:underline"
					>
						<IconArrowLeft className="h-4 w-4" />
						{t("backToExpression")}
					</Link>
					<section className="flex flex-col gap-2 rounded-2xl border border-[#0D4D4D]/10 bg-[#D4E8EA] p-6">
						<h1 className="text-xl font-semibold text-[#0D4D4D]">
							{t("expressionNotEditableTitle")}
						</h1>
						<p className="text-sm leading-relaxed text-gray-600">
							{t("expressionNotEditableDescription")}
						</p>
					</section>
				</main>
			)}

			{!isLoading && !isError && data && (data.status === "draft" || data.status === "rejected") && (
				<ExpressionEditFormContent expression={data} />
			)}
		</ExpressionAccessGate>
	);
}

function ExpressionEditFormContent({
	expression,
}: {
	expression: ExpressionDetail;
}) {
	const { t } = useTranslation("common");
	const router = useRouter();
	const draft = useExpressionDraft({
		initialForm: formStateFromExpression(expression),
	});
	const { save, isSaving } = useExpressionEditor();
	const {
		form,
		step,
		goNext,
		isFormValid,
		focusFirstInvalidStep,
		setSubmitError,
	} = draft;

	const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
		event.preventDefault();

		if (step < REVIEW_STEP) {
			goNext();
			return;
		}

		if (!isFormValid) {
			focusFirstInvalidStep();
			return;
		}

		setSubmitError(null);

		try {
			await save(expression, form);
			toast.success(t("expressionUpdated"));
			router.push(`${LIST_HREF}/${expression.id}`);
		} catch (error) {
			if (error instanceof ExpressionEditorError) {
				if (error.code === "partialSave") {
					// The core draft was saved, but a child record failed. Send the
					// contributor back to the fresh detail so retrying cannot add
					// duplicate words, examples or translations.
					toast.error(t("expressionPartialSave"));
					router.push(`${LIST_HREF}/${expression.id}`);
					return;
				}

				const key = "expressionTranslationUnsupported";
				setSubmitError(t(key));
				toast.error(t(key));
				return;
			}

			const readable = readErrorMessage(
				error,
				t("expressionSaveFailed"),
			);
			setSubmitError(readable);
			toast.error(readable);
		}
	};

	return (
		<ExpressionFormShell
			draft={draft}
			listHref={`${LIST_HREF}/${expression.id}`}
			titleKey="editExpressionTitle"
			descriptionKey="editExpressionDescription"
			submitLabelKey="saveChanges"
			submittingLabelKey="savingChanges"
			expressionId={expression.id}
			isSubmitting={isSaving}
			onSubmit={handleSubmit}
		/>
	);
}
