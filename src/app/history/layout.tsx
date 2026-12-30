import type { ReactNode } from "react";
import { buildNoIndexMetadata } from "@/lib/seo";

export const metadata = buildNoIndexMetadata("History");

export default function HistoryLayout({ children }: { children: ReactNode }) {
  return children;
}
