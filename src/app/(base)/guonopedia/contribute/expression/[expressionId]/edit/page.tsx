import { ExpressionEditForm } from "@/features/guonopedia/contributors";

export const metadata = {
	title: "Edit expression | Guọnọpedia",
	description: "Edit an expression draft before sending it for review.",
};

export default async function EditExpressionPage({
	params,
}: {
	params: Promise<{ expressionId: string }>;
}) {
	const { expressionId } = await params;
	return <ExpressionEditForm expressionId={expressionId} />;
}
