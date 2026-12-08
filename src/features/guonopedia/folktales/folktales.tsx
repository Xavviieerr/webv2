import FolktalesContent from "./main";
import { normalizeFolktaleQuery } from "./utils";
import type { FolktaleQuery } from "./types";

const FolktalesFeature = ({
	query,
}: {
	query: Partial<{ type: string; search: string; page: string | number }>;
}) => {
	const normalized: FolktaleQuery = normalizeFolktaleQuery(query);
	return <FolktalesContent query={normalized} />;
};

export default FolktalesFeature;
