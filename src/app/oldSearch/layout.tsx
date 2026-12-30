import type { ReactNode } from "react";
import { buildNoIndexMetadata } from "@/lib/seo";

export const metadata = buildNoIndexMetadata("Search");

export default function OldSearchLayout({ children }: { children: ReactNode }) {
  return children;
}
