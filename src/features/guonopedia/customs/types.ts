export const CUSTOM_CATEGORIES = [
	"ceremonies_and_rites",
	"festivals_and_celebrations",
	"food_and_cuisine",
	"clothing_and_attire",
	"language_and_proverbs",
	"arts_and_crafts",
	"beliefs_and_spirituality",
	"social_norms_and_etiquette",
] as const;

export type CustomCategory = (typeof CUSTOM_CATEGORIES)[number];

export const CUSTOM_STATUSES = ["pending", "approved", "rejected"] as const;

export type CustomStatus = (typeof CUSTOM_STATUSES)[number];

/** Submit/author object occasionally attached to list rows. */
export interface CustomSubmitter {
	id: string;
	username?: string | null;
	firstName?: string | null;
	lastName?: string | null;
	email?: string | null;
}

export interface CustomListItem {
	id: string;
	title: string;
	localTitle?: string | null;
	category?: CustomCategory | string | null;
	subCategory?: string | null;
	shortDescription: string;
	introDescription?: string | null;
	region?: string | null;
	season?: string | null;
	period?: string | null;
	historicalOrigin?: string | null;
	isStillPracticed?: boolean | null;
	modernAdaptation?: string | null;
	status: CustomStatus | string;
	submittedBy?: CustomSubmitter | string | null;
	createdAt: string;
	updatedAt: string;
}

export interface CustomListData {
	items: CustomListItem[];
	total: number;
	totalPages: number;
	hasNext: boolean;
	hasPrev: boolean;
	page: number;
	limit: number;
}

export interface CustomListResponse {
	data: CustomListData;
	message?: string;
}

export interface CustomListParams {
	page?: number;
	limit?: number;
	category?: string;
	status?: string;
}

export interface CustomEntry {
	id: string;
	sectionId?: string;
	title: string;
	content: string;
	photos?: string[];
	order: number;
	createdBy?: string;
	createdAt?: string;
	updatedAt?: string;
}

export interface CustomSection {
	id: string;
	customId?: string;
	title: string;
	overview?: string | null;
	order: number;
	createdBy?: string;
	entries?: CustomEntry[];
	createdAt?: string;
	updatedAt?: string;
}

export interface CustomDetail
	extends Omit<CustomListItem, "submittedBy" | "status"> {
	/** Present on the public endpoint, but guarded because older records omit it. */
	status?: CustomStatus | string;
	coverImage?: string | null;
	images?: string[];
	videoUrls?: string[];
	tags?: string[];
	viewCount?: number | null;
	submittedById?: string | null;
	submittedBy?: CustomSubmitter | string | null;
	approvedById?: string | null;
	approvedAt?: string | null;
	rejectedById?: string | null;
	rejectionReason?: string | null;
	sections?: CustomSection[];
	metadata?: unknown[];
	rowVersion?: number;
	deletedAt?: string | null;
}

export interface CustomDetailResponse {
	data: CustomDetail;
	message?: string;
}

/** Normalised query used by the public custom reader. */
export interface CustomQuery {
	category: string;
	search: string;
	page: number;
}
