import {
  IconBook,
  IconUser,
  IconStar,
  IconPalette,
  IconBook2,
  IconMessage,
  IconMapPin,
} from "@tabler/icons-react";
import type { ElementType } from "react";
import {
  isGuonopediaSectionEnabled,
  type GuonopediaSectionKey,
} from "../../constants/availability";

export interface GuonopediaCategory {
  titleKey: string;
  descriptionKey: string;
  icon: ElementType;
  iconBg: string;
  href?: string;
  isReady: boolean;
  countLabel?: string;
}

const GUONOPEDIA_CARD_ICON_BG = "#0D4D4D";

const sectionHref = (section: GuonopediaSectionKey, href: string) =>
  isGuonopediaSectionEnabled(section) ? href : undefined;

export const guonopediaCategories: GuonopediaCategory[] = [
  {
    titleKey: "urhoboDictionary",
    descriptionKey: "dictionaryDescription",
    icon: IconBook,
    iconBg: GUONOPEDIA_CARD_ICON_BG,
    href: sectionHref("dictionary", "/dashboard/dictionary"),
    isReady: isGuonopediaSectionEnabled("dictionary"),
    countLabel: "entries",
  },
  {
    titleKey: "names",
    descriptionKey: "namesDescription",
    icon: IconUser,
    iconBg: GUONOPEDIA_CARD_ICON_BG,
    href: sectionHref("names", "/dashboard/names"),
    isReady: isGuonopediaSectionEnabled("names"),
    countLabel: "names",
  },
  {
    titleKey: "notableFigures",
    descriptionKey: "notableUrhoboLeaders",
    icon: IconStar,
    iconBg: GUONOPEDIA_CARD_ICON_BG,
    href: sectionHref("figures", "/dashboard/figures"),
    isReady: isGuonopediaSectionEnabled("figures"),
    countLabel: "figures",
  },
  {
    titleKey: "places",
    descriptionKey: "placesDescription",
    icon: IconMapPin,
    iconBg: GUONOPEDIA_CARD_ICON_BG,
    href: sectionHref("places", "/dashboard/places"),
    isReady: isGuonopediaSectionEnabled("places"),
    countLabel: "placesCount",
  },
  {
    titleKey: "customAndTradition",
    descriptionKey: "customAndTraditionDescription",
    icon: IconPalette,
    iconBg: GUONOPEDIA_CARD_ICON_BG,
    href: sectionHref("customs", "/dashboard/customs"),
    isReady: isGuonopediaSectionEnabled("customs"),
  },
  {
    titleKey: "folktales",
    descriptionKey: "folktalesDescription",
    icon: IconBook2,
    iconBg: GUONOPEDIA_CARD_ICON_BG,
    href: sectionHref("folktales", "/dashboard/folktales"),
    isReady: isGuonopediaSectionEnabled("folktales"),
  },
  {
    titleKey: "expressions",
    descriptionKey: "expressionsDescription",
    icon: IconMessage,
    iconBg: GUONOPEDIA_CARD_ICON_BG,
    href: sectionHref("expressions", "/dashboard/expressions"),
    isReady: isGuonopediaSectionEnabled("expressions"),
  },
];
