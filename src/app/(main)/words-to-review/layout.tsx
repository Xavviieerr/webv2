import type { ReactNode } from "react";
import { buildNoIndexMetadata } from "@/lib/seo";

export const metadata = buildNoIndexMetadata("Words to Review");

export default function WordsToReviewLayout({
  children,
}: {
  children: ReactNode;
}) {
  return children;
}
