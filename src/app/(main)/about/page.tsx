import About from "@/components/landingPage/about";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "About Guọnọ — Urhobo Language & Culture",
  description:
    "Learn about Guọnọ, a community dedicated to reviving, promoting and documenting the Urhobo language and culture.",
  path: "/about",
  absoluteTitle: true,
});

export default function NewAbout() {
  return (
    <div>
      <About />
    </div>
  );
}
