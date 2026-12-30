import React from "react";

import Home from "@/components/landingPage/home";
import { buildPageMetadata } from "@/lib/seo";
import enCommon from "../../../../public/locales/en/common.json";

export const metadata = buildPageMetadata({
  title: "Learn Urhobo — Language, Words & Culture",
  description: enCommon.guonoIsADigitalPlatform,
  path: "/home",
  languages: {
    en: "/home",
    urh: "/uwevwi",
    "x-default": "/home",
  },
});

export default function NewHome() {
  return (
    <div className=" mx-auto">
      <Home />
    </div>
  );
}
