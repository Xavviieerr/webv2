import ExpressionsContent from "./main";
import { normalizeExpressionQuery } from "./utils";
import type { ExpressionQuery } from "./types";

const ExpressionsFeature = ({
	query,
}: {
	query: Partial<{
		kind: string;
		theme: string;
		search: string;
		page: string | number;
	}>;
}) => {
	const normalized: ExpressionQuery = normalizeExpressionQuery(query);
	return <ExpressionsContent query={normalized} />;
};

export default ExpressionsFeature;
