import { FolktalesFeature } from "@/features/guonopedia/folktales";
import { IconLoaderQuarter } from "@tabler/icons-react";
import React, { Suspense } from "react";

export const metadata = {
	title: "Folktales | Guọnọpedia",
	description:
		"Browse approved Urhobo folktales, search by title or summary, and read a story from start to finish.",
};

const FolktalesPage = async ({
	searchParams,
}: {
	searchParams: Promise<{
		type?: string;
		search?: string;
		page?: string;
	}>;
}) => {
	const { type = "all", search = "", page = "1" } = await searchParams;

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
			<FolktalesFeature query={{ type, search, page }} />
		</Suspense>
	);
};

export default FolktalesPage;
