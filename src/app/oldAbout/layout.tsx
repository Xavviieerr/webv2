import type { ReactNode } from "react";
import { buildNoIndexMetadata } from "@/lib/seo";

export const metadata = buildNoIndexMetadata("About");

export default function OldAboutLayout({ children }: { children: ReactNode }) {
  return children;
}
