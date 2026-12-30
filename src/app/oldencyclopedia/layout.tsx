import type { ReactNode } from "react";
import { buildNoIndexMetadata } from "@/lib/seo";

export const metadata = buildNoIndexMetadata("Encyclopedia");

export default function OldEncyclopediaLayout({
  children,
}: {
  children: ReactNode;
}) {
  return children;
}
