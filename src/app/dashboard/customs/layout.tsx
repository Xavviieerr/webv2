import type { ReactNode } from "react";
import { ComingSoonPage } from "@/components/coming-soon/ComingSoonPage";
import { isGuonopediaSectionEnabled } from "@/features/guonopedia/constants/availability";

export default function CustomsLayout({ children }: { children: ReactNode }) {
	if (!isGuonopediaSectionEnabled("customs")) {
		return (
			<ComingSoonPage
				titleKey="customAndTradition"
				descriptionKey="customAndTraditionDescription"
				backHref="/guonopedia"
				backLabelKey="backToGuonopedia"
			/>
		);
	}

	return children;
}
