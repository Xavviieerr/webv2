import { z } from "zod";
import { EXPRESSION_KINDS } from "@/features/guonopedia/expressions/types";

export const expressionCoreDraftSchema = z.object({
	text: z.string().trim().min(1, "requiredField"),
	kind: z
		.string()
		.min(1, "requiredField")
		.refine(
			(value) => (EXPRESSION_KINDS as readonly string[]).includes(value),
			"requiredField",
		),
	meaning: z.string().trim().min(1, "requiredField").min(2, "expressionMeaningMin"),
});

export type ExpressionCoreDraft = z.infer<typeof expressionCoreDraftSchema>;
