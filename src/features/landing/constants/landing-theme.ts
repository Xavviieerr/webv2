/**
 * Theme primitives for the image-driven welcome landing page.
 *
 * The app has no global colour-mode provider, so the landing page owns its own
 * two-tone palette. Keeping the theme type, storage key and default in one
 * module means the hook, the palette map and the toggle cannot drift apart.
 */

export type WelcomeTheme = "light" | "dark";

export const WELCOME_THEME_STORAGE_KEY = "guono-welcome-theme";

/**
 * The supplied artwork is built around the deep teal surface, so that is what
 * a first-time visitor sees. Flip this single value to default to cream.
 */
export const DEFAULT_WELCOME_THEME: WelcomeTheme = "dark";

export const WELCOME_THEME_ORDER: WelcomeTheme[] = ["light", "dark"];

export function isWelcomeTheme(value: unknown): value is WelcomeTheme {
  return value === "light" || value === "dark";
}

export function nextWelcomeTheme(theme: WelcomeTheme): WelcomeTheme {
  return theme === "dark" ? "light" : "dark";
}
