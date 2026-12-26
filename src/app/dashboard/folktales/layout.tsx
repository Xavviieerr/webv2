import type { ReactNode } from "react";
import { ComingSoonPage } from "@/components/coming-soon/ComingSoonPage";
import { isGuonopediaSectionEnabled } from "@/features/guonopedia/constants/availability";

export default function FolktalesLayout({ children }: { children: ReactNode }) {
	if (!isGuonopediaSectionEnabled("folktales")) {
		return (
			<ComingSoonPage
				titleKey="folktales"
				descriptionKey="folktalesDescription"
				backHref="/guonopedia"
				backLabelKey="backToGuonopedia"
			/>
		);
	}

	return children;
}
