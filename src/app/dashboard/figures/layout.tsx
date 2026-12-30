import type { ReactNode } from "react";
import { ComingSoonPage } from "@/components/coming-soon/ComingSoonPage";
import { isGuonopediaSectionEnabled } from "@/features/guonopedia/constants/availability";

export default function FiguresLayout({ children }: { children: ReactNode }) {
	if (!isGuonopediaSectionEnabled("figures")) {
		return (
			<ComingSoonPage
				titleKey="notableFigures"
				descriptionKey="notableUrhoboLeaders"
				backHref="/guonopedia"
				backLabelKey="backToGuonopedia"
			/>
		);
	}

	return children;
}
