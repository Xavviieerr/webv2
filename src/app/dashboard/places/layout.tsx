import type { ReactNode } from "react";
import { ComingSoonPage } from "@/components/coming-soon/ComingSoonPage";
import { isGuonopediaSectionEnabled } from "@/features/guonopedia/constants/availability";

export default function PlacesLayout({ children }: { children: ReactNode }) {
	if (!isGuonopediaSectionEnabled("places")) {
		return (
			<ComingSoonPage
				titleKey="places"
				descriptionKey="placesDescription"
				backHref="/guonopedia"
				backLabelKey="backToGuonopedia"
			/>
		);
	}

	return children;
}
