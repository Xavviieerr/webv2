import { CustomsFeature } from "@/features/guonopedia/customs";
import { IconLoaderQuarter } from "@tabler/icons-react";
import React, { Suspense } from "react";

export const metadata = {
	title: "Customs & Traditions | Guọnọpedia",
	description:
		"Browse approved Urhobo customs and traditions, search by title or description, and read each practice in detail.",
};

const CustomsPage = async ({
	searchParams,
}: {
	searchParams: Promise<{
		category?: string;
		search?: string;
		page?: string;
	}>;
}) => {
	const { category = "all", search = "", page = "1" } = await searchParams;

	return (
		<Suspense
			fallback={
				<div className="flex min-h-[80vh] w-full items-center justify-center py-8 lg:px-8 md:px-4 px-0">
					<IconLoaderQuarter
						size={48}
						className="animate-spin text-foreground-50"
					/>
				</div>
			}
		>
			<CustomsFeature query={{ category, search, page }} />
		</Suspense>
	);
};

export default CustomsPage;
