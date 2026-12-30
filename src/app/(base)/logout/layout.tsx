import type { ReactNode } from "react";
import { buildNoIndexMetadata } from "@/lib/seo";

export const metadata = buildNoIndexMetadata("Log out");

export default function LogoutLayout({ children }: { children: ReactNode }) {
  return children;
}
