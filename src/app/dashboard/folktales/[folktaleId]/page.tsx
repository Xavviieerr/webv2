import { SingleFolktaleFeature } from "@/features/guonopedia/folktales";

export const metadata = {
	title: "Folktale | Guọnọpedia",
	description:
		"Read an approved Urhobo folktale from Guọnọpedia, including its story, glossary and cultural context.",
};

export default async function FolktaleDetailPage({
	params,
}: {
	params: Promise<{ folktaleId: string }>;
}) {
	const { folktaleId } = await params;
	return <SingleFolktaleFeature folktaleId={folktaleId} />;
}
