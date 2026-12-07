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
  /** Primary foreground colour, inherited by most text. */
  text: string;
  /** Secondary copy: greetings, copyright, taglines. */
  muted: string;
  /** Hairline dividers and menu borders. */
  hairline: string;
  /** Dark conversion button used in the welcome header. */
  navigationButton: string;
  /** Filled button that mirrors the page foreground colour. */
  accentButton: string;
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
    text: "text-[#05353A]",
    muted: "text-[#05353A]/65",
    hairline: "border-[#05353A]/15",
    navigationButton:
      "bg-[#05353A] text-[#FBEDCA] hover:bg-[#02474F] focus-visible:ring-[#05353A]/35",
    accentButton:
      "border border-transparent bg-[#05353A] text-[#FBEDCA] hover:bg-[#02474F] focus-visible:ring-[#05353A]/35",
    logo: "/guono-logo.svg",
    phoneShadow: "drop-shadow-[0_28px_60px_rgba(5,53,58,0.22)]",
    focusRing: "focus-visible:ring-[#05353A]/40",
  },
  dark: {
    page: "bg-[#05353A]",
    text: "text-[#FBEDCA]",
    muted: "text-[#FBEDCA]/60",
    hairline: "border-[#FBEDCA]/20",
    navigationButton:
      "border border-[#FBEDCA]/25 bg-[#022A2F] text-[#FBEDCA] hover:bg-[#03373D] focus-visible:ring-[#FBEDCA]/50",
    accentButton:
      "border border-transparent bg-[#FBEDCA] text-[#05353A] hover:bg-white focus-visible:ring-[#FBEDCA]/50",
    logo: "/guono-logo-cream.svg",
    phoneShadow: "drop-shadow-[0_32px_70px_rgba(0,0,0,0.45)]",
    focusRing: "focus-visible:ring-[#FBEDCA]/50",
  },
};
