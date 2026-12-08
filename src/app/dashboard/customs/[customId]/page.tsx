import { SingleCustomFeature } from "@/features/guonopedia/customs";

export const metadata = {
	title: "Custom | Guọnọpedia",
	description:
		"Read an approved Urhobo custom or tradition from Guọnọpedia, including its history, practice and cultural context.",
};

export default async function CustomDetailPage({
	params,
}: {
	params: Promise<{ customId: string }>;
}) {
	const { customId } = await params;
	return <SingleCustomFeature customId={customId} />;
}
