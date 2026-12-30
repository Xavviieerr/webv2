import Home from "@/components/landingPage/home";
import { buildPageMetadata } from "@/lib/seo";
import urhoboCommon from "../../../../public/locales/urhobo/common.json";

export const metadata = buildPageMetadata({
  title: urhoboCommon.revivingUrhobo,
  description: `${urhoboCommon.revivingUrhobo}. ${urhoboCommon.connectingPeople}.`,
  path: "/uwevwi",
  languages: {
    en: "/home",
    urh: "/uwevwi",
    "x-default": "/home",
  },
});

export default function UwevwiPage() {
  return (
    <div className=" mx-auto">
      <Home />
    </div>
  );
}
