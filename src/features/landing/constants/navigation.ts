/**
 * Every public destination the welcome landing page should expose.
 *
 * The page itself carries the hero calls to action; this list makes sure no
 * public route is orphaned. Labels are translation keys so the row follows the
 * active language like the rest of the app.
 */

export interface WelcomeFooterLink {
  labelKey: string;
  href: string;
}

export const WELCOME_FOOTER_LINKS: WelcomeFooterLink[] = [
  { labelKey: "termsAndConditions", href: "/terms" },
  { labelKey: "privacyPolicy", href: "/privacy" },
];

export const WELCOME_ABOUT_HREF = "/about";
export const WELCOME_CLASSES_HREF = "/classes";
export const WELCOME_CONTRIBUTE_HREF = "/guonopedia/contribute/apply";
export const WELCOME_DONATE_HREF = "/donate";
export const WELCOME_SIGN_UP_HREF = "/signup";

/** App store listings, shared with the rest of the app via `@/constants`. */
export { APP_STORE_URL, GOOGLE_PLAY_URL } from "@/constants/store-links";
