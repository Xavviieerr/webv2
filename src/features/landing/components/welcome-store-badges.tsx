"use client";

import Image from "next/image";
import { useTranslation } from "react-i18next";

import { cn } from "@/lib/utils";
import { APP_STORE_URL, GOOGLE_PLAY_URL } from "../constants/navigation";

const BADGE_CLASSES =
  "inline-flex items-center gap-2 rounded-lg bg-black/85 py-1.5 pl-2 pr-3 text-white ring-1 ring-white/25 transition-opacity hover:opacity-85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70";

/**
 * App Store / Google Play pills shown beneath the phone mockup. The URLs come
 * from the app-wide `@/constants/store-links` module, so these badges point at
 * exactly the same listings as the `/home` page.
 */
export function WelcomeStoreBadges({ className }: { className?: string }) {
  const { t } = useTranslation("common");

  return (
    <div className={cn("flex items-center gap-1.5", className)}>
      <a
        href={APP_STORE_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Download on the App Store"
        className={BADGE_CLASSES}
      >
        <Image
          src="/apple-white1.png"
          alt=""
          width={22}
          height={22}
          className="h-5 w-5 shrink-0 object-contain"
        />
        <span className="flex flex-col leading-none">
          <span className="text-[8px] font-normal">{t("downloadOnThe")}</span>
          <span className="mt-0.5 text-[11px] font-semibold">App Store</span>
        </span>
      </a>

      <a
        href={GOOGLE_PLAY_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Get it on Google Play"
        className={BADGE_CLASSES}
      >
        <Image
          src="/icons8-google-play.svg"
          alt=""
          width={22}
          height={22}
          className="h-5 w-5 shrink-0 object-contain"
        />
        <span className="flex flex-col leading-none">
          <span className="text-[8px] font-normal">{t("getItOn")}</span>
          <span className="mt-0.5 text-[11px] font-semibold">Google Play</span>
        </span>
      </a>
    </div>
  );
}
