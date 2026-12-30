import type { ReactNode } from "react";
import { ComingSoonPage } from "@/components/coming-soon/ComingSoonPage";
import { CONTRIBUTOR_PROGRAM_ENABLED } from "@/features/guonopedia/constants/availability";
import { buildNoIndexMetadata } from "@/lib/seo";

export const metadata = buildNoIndexMetadata("Contribute");

export default function ContributorLayout({
	children,
}: {
	children: ReactNode;
}) {
	if (!CONTRIBUTOR_PROGRAM_ENABLED) {
		return (
			<ComingSoonPage
				titleKey="contributorHubTitle"
				descriptionKey="contributorProgramDescription"
				backHref="/guonopedia"
				backLabelKey="backToGuonopedia"
			/>
		);
	}

	return children;
}
