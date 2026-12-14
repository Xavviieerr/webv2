import { ExpressionCreateForm } from "@/features/guonopedia/contributors";

export const metadata = {
	title: "Contribute an expression | Guọnọpedia",
	description:
		"Share a proverb, idiom, saying or riddle with Guọnọpedia. Save it as a draft now; review submission opens once themes are available.",
};

export default function NewExpressionPage() {
	return <ExpressionCreateForm />;
}
