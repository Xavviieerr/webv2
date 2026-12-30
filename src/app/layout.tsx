import { ReactNode } from "react";
import "./global.css";
import { Metadata } from "next";
import { URLS } from "@/constants/urls";
import { Providers } from "@/utils/app-provider";
import AuthGuard from "@/features/auth/components/AuthGuard";
import { Plus_Jakarta_Sans } from "next/font/google";
import {
  OG_IMAGE_ALT,
  OG_IMAGE_PATH,
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_URL,
  absoluteUrl,
  siteJsonLd,
} from "@/lib/seo";

const plusSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-plus-sans",
});

const defaultTitle = "Guọnọ — Urhobo Language & Learning";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: SITE_NAME,
  verification: {
    google: "gAWQdbLeSvXcD471mhHAgJCw7J9lMmFBCCbiLVCIn18",
  },
  title: {
    default: defaultTitle,
    template: "%s | Guọnọ",
  },
  description: SITE_DESCRIPTION,
  openGraph: {
    title: defaultTitle,
    description: SITE_DESCRIPTION,
    url: SITE_URL,
    siteName: SITE_NAME,
    type: "website",
    images: [
      {
        url: absoluteUrl(OG_IMAGE_PATH),
        width: 1200,
        height: 630,
        alt: OG_IMAGE_ALT,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@guono_dict",
    title: defaultTitle,
    description: SITE_DESCRIPTION,
    images: [absoluteUrl(OG_IMAGE_PATH)],
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body
        className={`${plusSans.variable} font-sf antialiased bg-backg min-h-svh`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(siteJsonLd()) }}
        />
        <Providers>
          <AuthGuard>{children}</AuthGuard>
        </Providers>
      </body>
    </html>
  );
}
