import { z } from "zod";

export const classApplicationSchema = z
	.object({
		fullName: z.string().trim().min(2, "requiredField").max(120, "requiredField"),
		email: z.string().trim().email("invalidEmail"),
		whatsappPhone: z
			.string()
			.trim()
			.min(6, "requiredField")
			.max(40, "requiredField"),
		basedIn: z.string().trim().min(1, "requiredField").max(100, "requiredField"),
		whoFor: z.string().min(1, "requiredField"),
		urhoboLevel: z.string().min(1, "requiredField"),
		goals: z.array(z.string()).min(1, "selectAtLeastOneGoal"),
		dialect: z.string().min(1, "requiredField"),
		dialectOther: z.string().trim().optional(),
		preferredSessionTime: z.string().min(1, "requiredField"),
		packageInterest: z.string().min(1, "requiredField"),
		minutesPerDay: z.string().min(1, "requiredField"),
		coachStyle: z.string().min(1, "requiredField"),
		message: z.string().trim().max(2000, "classMessageTooLong").optional(),
		consent: z.boolean().refine((value) => value, "consentRequired"),
	})
	.superRefine((data, ctx) => {
		if (data.dialect === "other" && !data.dialectOther?.trim()) {
			ctx.addIssue({
				code: z.ZodIssueCode.custom,
				path: ["dialectOther"],
				message: "requiredField",
			});
		}
	});

export type ClassApplicationFormValues = z.infer<typeof classApplicationSchema>;
