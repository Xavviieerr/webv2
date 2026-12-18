import { ExpressionsFeature } from "@/features/guonopedia/expressions";
import { IconLoaderQuarter } from "@tabler/icons-react";
import React, { Suspense } from "react";

export const metadata = {
	title: "Expressions | Guọnọpedia",
	description:
		"Browse approved Urhobo proverbs, idioms, sayings and riddles, and read them in your language.",
};

const ExpressionsPage = async ({
	searchParams,
}: {
	searchParams: Promise<{
		kind?: string;
		theme?: string;
		search?: string;
		page?: string;
	}>;
}) => {
	const {
		kind = "all",
		theme = "all",
		search = "",
		page = "1",
	} = await searchParams;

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
			<ExpressionsFeature query={{ kind, theme, search, page }} />
		</Suspense>
	);
};

export default ExpressionsPage;
