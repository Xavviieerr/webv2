export type Language = "en" | "urhobo";

export interface LocalizedRoutePair {
  en: string;
  urhobo: string;
}

/**
 * Routes that exist in both English and Urhobo. The URL is the source of truth
 * for the language of an indexable localized page.
 */
export const LOCALIZED_ROUTES: Record<string, LocalizedRoutePair> = {
  "/home": { en: "/home", urhobo: "/uwevwi" },
  "/uwevwi": { en: "/home", urhobo: "/uwevwi" },
  "/about": { en: "/about", urhobo: "/kpahe" },
  "/kpahe": { en: "/about", urhobo: "/kpahe" },
  "/donate": { en: "/donate", urhobo: "/siobonu" },
  "/siobonu": { en: "/donate", urhobo: "/siobonu" },
};

export function getLocalizedRoute(pathname: string): LocalizedRoutePair | undefined {
  return LOCALIZED_ROUTES[pathname];
}

export function getLocalizedPath(
  pathname: string,
  language: Language,
): string | undefined {
  return LOCALIZED_ROUTES[pathname]?.[language];
}

export function getLanguageForLocalizedPath(pathname: string): Language | undefined {
  const route = LOCALIZED_ROUTES[pathname];
  if (!route) return undefined;
  if (route.en === pathname) return "en";
  if (route.urhobo === pathname) return "urhobo";
  return undefined;
}
