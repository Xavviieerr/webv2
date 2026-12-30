import type { Metadata } from "next";
import { URLS } from "@/constants/urls";
import enCommon from "../../public/locales/en/common.json";

export const SITE_NAME = "Guọnọ";
export const SITE_URL = URLS.INTERNALS.base.replace(/\/$/, "");
export const SITE_DESCRIPTION = enCommon.guonoIsADigitalPlatform;
export const OG_IMAGE_PATH = "/og-image";
export const OG_IMAGE_ALT = `${SITE_NAME} — ${enCommon.revivingUrhobo}. ${enCommon.connectingPeople}.`;
export const SOCIAL_LINKS = [
  "https://x.com/guono_dict/",
  "https://www.instagram.com/guono_urhobo_dictionary",
  "https://web.facebook.com/profile.php?id=61561435329870",
];

export function absoluteUrl(path = "/"): string {
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}

export function fullSiteTitle(title: string): string {
  return title.includes(SITE_NAME) ? title : `${title} | ${SITE_NAME}`;
}

interface PageMetadataOptions {
  title: string;
  description: string;
  path: string;
  /** Defaults to path. Use when this URL duplicates another canonical page. */
  canonicalPath?: string;
  /** Provide the complete title when it already contains the brand. */
  absoluteTitle?: boolean;
  noIndex?: boolean;
  follow?: boolean;
  languages?: Record<string, string>;
}

export function buildPageMetadata({
  title,
  description,
  path,
  canonicalPath = path,
  absoluteTitle = false,
  noIndex = false,
  follow = true,
  languages,
}: PageMetadataOptions): Metadata {
  const fullTitle = absoluteTitle ? title : fullSiteTitle(title);
  const image = {
    url: absoluteUrl(OG_IMAGE_PATH),
    width: 1200,
    height: 630,
    alt: OG_IMAGE_ALT,
  };

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: {
      canonical: absoluteUrl(canonicalPath),
      ...(languages
        ? {
            languages: Object.fromEntries(
              Object.entries(languages).map(([language, languagePath]) => [
                language,
                absoluteUrl(languagePath),
              ]),
            ),
          }
        : {}),
    },
    openGraph: {
      title: fullTitle,
      description,
      url: absoluteUrl(path),
      siteName: SITE_NAME,
      type: "website",
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      site: "@guono_dict",
      title: fullTitle,
      description,
      images: [absoluteUrl(OG_IMAGE_PATH)],
    },
    ...(noIndex
      ? { robots: { index: false, follow } }
      : {}),
  };
}

export function buildNoIndexMetadata(
  title: string,
  follow = true,
): Metadata {
  return {
    title,
    robots: { index: false, follow },
  };
}

export function siteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: SITE_NAME,
        url: SITE_URL,
        logo: absoluteUrl("/guono-logo.svg"),
        sameAs: SOCIAL_LINKS,
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        name: SITE_NAME,
        url: SITE_URL,
        description: SITE_DESCRIPTION,
        publisher: { "@id": `${SITE_URL}/#organization` },
      },
    ],
  };
}
