/**
 * Rotating promotional lines for the welcome hero.
 *
 * Each entry pairs the Urhobo line with its English reading; the typewriter
 * shows only the one that matches the active interface language. Kept as data
 * rather than translation keys because the two halves belong together.
 */

export interface WelcomeTaglineLine {
  urhobo: string;
  english: string;
}

export const WELCOME_TAGLINE_LINES: WelcomeTaglineLine[] = [
  {
    urhobo: "Ghare eriare we",
    english: "Share your knowledge",
  },
  {
    urhobo: "Tota ve igbeyan we",
    english: "Talk with your friends",
  },
  {
    urhobo: "Yono vwe uhrobo",
    english: "Teach me Urhobo",
  },
  {
    urhobo: "Ghwoghwo ucho we",
    english: "Announce your progress",
  },
  {
    urhobo: "Yorie eta ekpokpo",
    english: "Ask for new words",
  },
];
