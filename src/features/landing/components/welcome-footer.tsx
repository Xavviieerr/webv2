"use client";

import Link from "next/link";
import { useTranslation } from "react-i18next";

import { cn } from "@/lib/utils";
import { WELCOME_PALETTE } from "../constants/landing-palette";
import type { WelcomeTheme } from "../constants/landing-theme";
import { WELCOME_FOOTER_LINKS } from "../constants/navigation";
import { ThemeToggle } from "./theme-toggle";

interface WelcomeFooterProps {
  theme: WelcomeTheme;
  onToggleTheme: () => void;
}

/**
 * Bottom bar: the compact route row that keeps every public destination
 * reachable, then copyright and the colour-mode toggle.
 */
export function WelcomeFooter({ theme, onToggleTheme }: WelcomeFooterProps) {
  const { t } = useTranslation("common");
  const palette = WELCOME_PALETTE[theme];
  const year = new Date().getFullYear();

  return (
    <footer className="relative z-10 mt-auto w-full px-5 pb-6 sm:px-8 lg:px-12 lg:pr-[280px]">
      <nav
        aria-label="Footer"
        className="flex flex-wrap gap-x-5 gap-y-2"
      >
        {WELCOME_FOOTER_LINKS.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className={cn(
              "rounded-sm text-[11px] font-medium uppercase tracking-[0.14em] transition-opacity hover:opacity-70 focus-visible:outline-none focus-visible:ring-2",
              palette.muted,
              palette.focusRing,
            )}
          >
            {t(link.labelKey)}
          </Link>
        ))}
      </nav>

      <div
        className={cn(
          "mt-5 flex flex-wrap items-center gap-3 border-t pt-4",
          palette.hairline,
        )}
      >
        <p
          className={cn(
            "text-[11px] uppercase tracking-[0.14em]",
            palette.muted,
          )}
        >
          © {year} Guọnọ. {t("allRightsReserved")}
        </p>
        <ThemeToggle theme={theme} onToggle={onToggleTheme} />
      </div>
    </footer>
  );
}
