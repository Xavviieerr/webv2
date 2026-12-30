import Donate from "@/components/newlayout/donate";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Support Guọnọ — Donate to Urhobo Language & Culture",
  description:
    "Support Guọnọ's work to revive and promote the Urhobo language and culture. Choose a donation method and help keep the language alive.",
  path: "/donate",
  absoluteTitle: true,
});

export default function NewDonate() {
  return <Donate />;
}
