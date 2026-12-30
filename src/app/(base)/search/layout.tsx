import QueryContextProvider from "@/features/search/lib/context";
import { buildNoIndexMetadata } from "@/lib/seo";
import React from "react";

export const metadata = buildNoIndexMetadata("Search");

const QueryLayout = ({ children }: { children: React.ReactNode }) => {
  return <QueryContextProvider>{children}</QueryContextProvider>;
};

export default QueryLayout;
