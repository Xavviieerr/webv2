import { URLS } from "@/constants/urls";
import type { MetadataRoute } from "next";

export const revalidate = 86400;

const base = URLS.INTERNALS.base.replace(/\/$/, "");

const localizedHomeAlternates = {
  languages: {
    en: `${base}/home`,
    urh: `${base}/uwevwi`,
    "x-default": `${base}/home`,
  },
};

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: `${base}/`,
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${base}/home`,
      changeFrequency: "monthly",
      priority: 0.9,
      alternates: localizedHomeAlternates,
    },
    {
      url: `${base}/uwevwi`,
      changeFrequency: "monthly",
      priority: 0.8,
      alternates: localizedHomeAlternates,
    },
    {
      url: `${base}/guonopedia`,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${base}/classes`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${base}/about`,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${base}/donate`,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${base}/privacy`,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${base}/terms`,
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];
}
