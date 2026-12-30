import { WelcomeLanding } from "@/features/landing";
import { SITE_DESCRIPTION, buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Guọnọ — Urhobo Language & Learning",
  description: SITE_DESCRIPTION,
  path: "/",
  absoluteTitle: true,
});

export default function RootPage() {
  return <WelcomeLanding />;
}
