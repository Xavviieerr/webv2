import { ExpressionDetailView } from "@/features/guonopedia/contributors";

export const metadata = {
	title: "Expression | Guọnọpedia",
	description: "An expression you have submitted to Guọnọpedia.",
};

export default async function ExpressionDetailPage({
	params,
}: {
	params: Promise<{ expressionId: string }>;
}) {
	const { expressionId } = await params;
	return <ExpressionDetailView expressionId={expressionId} />;
}
