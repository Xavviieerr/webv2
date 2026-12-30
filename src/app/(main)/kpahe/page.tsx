import About from "@/components/landingPage/about";
import { buildPageMetadata } from "@/lib/seo";

// The Urhobo route currently serves the same English content as /about, so it
// is kept out of the index and canonicalised to the English page.
export const metadata = buildPageMetadata({
  title: "About Guọnọ — Urhobo Language & Culture",
  description:
    "Learn about Guọnọ, a community dedicated to reviving, promoting and documenting the Urhobo language and culture.",
  path: "/kpahe",
  canonicalPath: "/about",
  absoluteTitle: true,
  noIndex: true,
});

export default function KpahePage() {
  return (
    <div>
      <About />
    </div>
  );
}
