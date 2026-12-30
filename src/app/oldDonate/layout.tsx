import type { ReactNode } from "react";
import { buildNoIndexMetadata } from "@/lib/seo";

export const metadata = buildNoIndexMetadata("Donate");

export default function OldDonateLayout({ children }: { children: ReactNode }) {
  return children;
}
