"use client";

import { useRouter } from "next/navigation";
import { useTranslation } from "react-i18next";
import toast from "react-hot-toast";
import { useCreateExpressionMutation, useAddExpressionRelationMutation } from "../api/expressionEndpoints";
import { EXPRESSION_CONTRIBUTE_PATH } from "@/features/guonopedia/expressions/constants";
import { buildExpressionPayload, buildRelationPayload } from "../expressionForm/payload";
import { REVIEW_STEP } from "../expressionForm/types";
import { useExpressionDraft } from "../expressionForm/useExpressionDraft";
import type { CreateExpressionResponse } from "@/features/guonopedia/expressions/types";
import { ExpressionAccessGate } from "./ExpressionAccessGate";
import { ExpressionFormShell } from "./expressionForm/ExpressionFormShell";

const LIST_HREF = EXPRESSION_CONTRIBUTE_PATH;

function readErrorMessage(error: unknown, fallback: string): string {
	const data = (
		error as {
			data?: { message?: string | string[]; errors?: string[] };
		}
	)?.data;
	const message = data?.message;
	const readable = Array.isArray(message) ? message[0] : message;
	if (readable) return readable;
	if (data?.errors?.length) return data.errors[0];
	return fallback;
}

export function ExpressionCreateForm() {
	const { t } = useTranslation("common");
	const router = useRouter();
	const [createExpression, { isLoading: isSubmitting }] =
		useCreateExpressionMutation();
	const [addRelation] = useAddExpressionRelationMutation();
	const draft = useExpressionDraft();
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
			const response = await createExpression(
				buildExpressionPayload(form),
			).unwrap();
			toast.success(t("expressionDraftSaved"));
			const created =
				response?.data ??
				(response as unknown as CreateExpressionResponse["data"]);
			const id = created?.id;

			// Relations cannot be sent with the create payload; the API only
			// accepts them once the source draft exists.
			if (id && form.relations.length > 0) {
				const results = await Promise.allSettled(
					form.relations
						.filter(
							(relation) =>
								relation.relatedExpressionId.trim().length > 0,
						)
						.map((relation) =>
							addRelation({
								expressionId: id,
								body: buildRelationPayload(relation),
							}).unwrap(),
						),
				);
				if (results.some((result) => result.status === "rejected")) {
					toast.error(t("expressionRelationsSaveFailed"));
				}
			}

			router.push(id ? `${LIST_HREF}/${id}` : LIST_HREF);
		} catch (error: unknown) {
			const readable = readErrorMessage(
				error,
				t("expressionSaveFailed"),
			);
			setSubmitError(readable);
			toast.error(readable);
		}
	};

	return (
		<ExpressionAccessGate>
			<ExpressionFormShell
				draft={draft}
				listHref={LIST_HREF}
				titleKey="contributeExpression"
				descriptionKey="contributeExpressionDescription"
				submitLabelKey="saveExpressionDraft"
				submittingLabelKey="savingExpressionDraft"
				submitHintKey="draftSaveHint"
				isSubmitting={isSubmitting}
				onSubmit={handleSubmit}
			/>
		</ExpressionAccessGate>
	);
}
