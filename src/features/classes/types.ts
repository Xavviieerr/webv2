export interface ClassApplicationFormState {
	fullName: string;
	email: string;
	whatsappPhone: string;
	basedIn: string;
	whoFor: string;
	urhoboLevel: string;
	goals: string[];
	dialect: string;
	dialectOther: string;
	preferredSessionTime: string;
	packageInterest: string;
	minutesPerDay: string;
	coachStyle: string;
	message: string;
	consent: boolean;
}

export interface ClassApplicationPayload {
	fullName: string;
	email: string;
	whatsappPhone: string;
	basedIn: string;
	whoFor: string;
	urhoboLevel: string;
	goals: string[];
	dialect: string;
	dialectOther: string;
	preferredSessionTime: string;
	packageInterest: string;
	minutesPerDay: number;
	coachStyle: string;
	message: string;
}

export interface ClassApplication {
	id?: string;
	referenceNumber: string;
	fullName?: string;
	email?: string;
	whatsappPhone?: string;
	basedIn?: string;
	whoFor?: string;
	urhoboLevel?: string;
	goals?: string[];
	dialect?: string;
	dialectOther?: string;
	preferredSessionTime?: string;
	packageInterest?: string;
	minutesPerDay?: number;
	coachStyle?: string;
	message?: string;
	status?: string;
	createdAt?: string;
	updatedAt?: string;
}

interface ClassApplicationEnvelope {
	data?: unknown;
	message?: string;
}

function asRecord(value: unknown): Record<string, unknown> | null {
	return value && typeof value === "object" && !Array.isArray(value)
		? (value as Record<string, unknown>)
		: null;
}

function pickString(record: Record<string, unknown>, keys: string[]): string {
	for (const key of keys) {
		const value = record[key];
		if (typeof value === "string" && value.trim()) return value;
	}
	return "";
}

/**
 * The API wraps application responses in `{ data: ... }`, sometimes with the
 * application nested under another key. Normalise those shapes so the form and
 * reference lookup only deal with one record type.
 */
export function extractClassApplication(response: unknown): ClassApplication {
	const envelope = asRecord(response) as ClassApplicationEnvelope | null;
	const outer = asRecord(envelope?.data) ?? asRecord(response);
	const nested =
		asRecord(outer?.application) ??
		asRecord(outer?.data) ??
		outer ??
		{};

	const referenceNumber = pickString(nested, [
		"referenceNumber",
		"reference",
		"applicationReference",
	]);

	return {
		id: pickString(nested, ["id", "_id"]) || undefined,
		referenceNumber,
		fullName: pickString(nested, ["fullName"]) || undefined,
		email: pickString(nested, ["email"]) || undefined,
		whatsappPhone: pickString(nested, ["whatsappPhone"]) || undefined,
		basedIn: pickString(nested, ["basedIn"]) || undefined,
		whoFor: pickString(nested, ["whoFor"]) || undefined,
		urhoboLevel: pickString(nested, ["urhoboLevel"]) || undefined,
		goals: Array.isArray(nested.goals)
			? nested.goals.filter(
					(goal): goal is string => typeof goal === "string",
				)
			: undefined,
		dialect: pickString(nested, ["dialect"]) || undefined,
		dialectOther: pickString(nested, ["dialectOther"]) || undefined,
		preferredSessionTime:
			pickString(nested, ["preferredSessionTime"]) || undefined,
		packageInterest: pickString(nested, ["packageInterest"]) || undefined,
		minutesPerDay:
			typeof nested.minutesPerDay === "number"
				? nested.minutesPerDay
				: undefined,
		coachStyle: pickString(nested, ["coachStyle"]) || undefined,
		message: pickString(nested, ["message"]) || undefined,
		status: pickString(nested, ["status"]) || undefined,
		createdAt: pickString(nested, ["createdAt", "submittedAt"]) || undefined,
		updatedAt: pickString(nested, ["updatedAt"]) || undefined,
	};
}
