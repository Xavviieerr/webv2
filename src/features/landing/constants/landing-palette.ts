import type { WelcomeTheme } from "./landing-theme";

/**
 * Every surface, text and control colour used by the welcome landing page.
 *
 * Classes are declared once here instead of being sprinkled through the
 * components, so the light and dark treatments stay symmetrical and a brand
 * colour can be adjusted in a single place.
 */
export interface WelcomePalette {
  /** Full-page background. */
  page: string;
  /** Primary foreground colour, inherited by most text and the wordmark. */
  text: string;
  /** Secondary copy: copyright, legal links. */
  muted: string;
  /** Hairline dividers and menu borders. */
  hairline: string;
  /** Dark conversion button used in the welcome header. */
  navigationButton: string;
  /** Filled button that mirrors the page foreground colour. */
  accentButton: string;
  /** Outlined companion to `accentButton` for secondary calls to action. */
  secondaryButton: string;
  /** Wordmark asset that matches the surface. */
  logo: string;
  /** Elevation applied to the phone mockup. */
  phoneShadow: string;
  /** Visible focus ring that survives on both surfaces. */
  focusRing: string;
}

export const WELCOME_PALETTE: Record<WelcomeTheme, WelcomePalette> = {
  light: {
    page: "bg-[#FBEDCA]",
    text: "text-[#212529]",
    muted: "text-[#212529]/65",
    hairline: "border-[#212529]/15",
    navigationButton:
      "bg-[#212529] text-[#FBEDCA] hover:bg-[#111315] focus-visible:ring-[#212529]/35",
    accentButton:
      "border border-transparent bg-[#212529] text-[#FBEDCA] hover:bg-[#111315] focus-visible:ring-[#212529]/35",
    secondaryButton:
      "border border-[#212529]/25 bg-transparent text-[#212529] hover:bg-[#212529]/10 focus-visible:ring-[#212529]/35",
    logo: "/guono-logo-ink.svg",
    phoneShadow: "drop-shadow-[0_28px_60px_rgba(33,37,41,0.25)]",
    focusRing: "focus-visible:ring-[#212529]/40",
  },
  dark: {
    page: "bg-[#212529]",
    text: "text-[#FBEDCA]",
    muted: "text-[#FBEDCA]/60",
    hairline: "border-[#FBEDCA]/15",
    navigationButton:
      "border border-[#FBEDCA]/20 bg-[#121517] text-[#FBEDCA] hover:bg-[#0B0D0E] focus-visible:ring-[#FBEDCA]/50",
    accentButton:
      "border border-transparent bg-[#FBEDCA] text-[#212529] hover:bg-[#FFF4DB] focus-visible:ring-[#FBEDCA]/50",
    secondaryButton:
      "border border-[#FBEDCA]/30 bg-transparent text-[#FBEDCA] hover:bg-[#FBEDCA]/10 focus-visible:ring-[#FBEDCA]/50",
    logo: "/guono-logo-cream.svg",
    phoneShadow: "drop-shadow-[0_32px_70px_rgba(0,0,0,0.55)]",
    focusRing: "focus-visible:ring-[#FBEDCA]/50",
  },
};
