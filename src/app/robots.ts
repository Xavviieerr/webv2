import { URLS } from "@/constants/urls";
import type { MetadataRoute } from "next";

const base = URLS.INTERNALS.base.replace(/\/$/, "");

// Private, auth-only, coming-soon, legacy and client-rendered word routes.
// They also carry noindex metadata where applicable.
const DISALLOWED_PATHS = [
  "/dashboard",
  "/search",
  "/settings",
  "/sports",
  "/history",
  "/words-to-review",
  "/logout",
  "/guonopedia/search/",
  "/guonopedia/contribute",
  "/oldAbout",
  "/oldDonate",
  "/oldSearch",
  "/oldencyclopedia",
];

export default function robots(): MetadataRoute.Robots {
  if (process.env.NEXT_PUBLIC_ENV === "staging") {
    return {
      rules: {
        userAgent: "*",
        disallow: "/",
      },
    };
  }

  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: DISALLOWED_PATHS,
      },
    ],
    sitemap: `${base}/sitemap.xml`,
    host: base,
  };
}
