import { SingleExpressionFeature } from "@/features/guonopedia/expressions";

export const metadata = {
	title: "Expression | Guọnọpedia",
	description:
		"Read an approved Urhobo expression from Guọnọpedia, including its meaning, words and examples.",
};

export default async function ExpressionDetailPage({
	params,
}: {
	params: Promise<{ expressionId: string }>;
}) {
	const { expressionId } = await params;
	return <SingleExpressionFeature expressionId={expressionId} />;
}
