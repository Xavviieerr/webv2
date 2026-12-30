import Donate from "@/components/newlayout/donate";
import { buildPageMetadata } from "@/lib/seo";

// The Urhobo route currently serves the same English content as /donate, so it
// is kept out of the index and canonicalised to the English page.
export const metadata = buildPageMetadata({
  title: "Support Guọnọ — Donate to Urhobo Language & Culture",
  description:
    "Support Guọnọ's work to revive and promote the Urhobo language and culture. Choose a donation method and help keep the language alive.",
  path: "/siobonu",
  canonicalPath: "/donate",
  absoluteTitle: true,
  noIndex: true,
});

export default function SiobonuPage() {
  return <Donate />;
}
