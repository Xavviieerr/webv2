import CustomsContent from "./main";
import { normalizeCustomQuery } from "./utils";
import type { CustomQuery } from "./types";

const CustomsFeature = ({
	query,
}: {
	query: Partial<{ category: string; search: string; page: string | number }>;
}) => {
	const normalized: CustomQuery = normalizeCustomQuery(query);
	return <CustomsContent query={normalized} />;
};

export default CustomsFeature;
