import type { ReactNode } from "react";
import { ComingSoonPage } from "@/components/coming-soon/ComingSoonPage";
import { isGuonopediaSectionEnabled } from "@/features/guonopedia/constants/availability";

export default function ExpressionsLayout({
	children,
}: {
	children: ReactNode;
}) {
	if (!isGuonopediaSectionEnabled("expressions")) {
		return (
			<ComingSoonPage
				titleKey="expressions"
				descriptionKey="expressionsDescription"
				backHref="/guonopedia"
				backLabelKey="backToGuonopedia"
			/>
		);
	}

	return children;
}
