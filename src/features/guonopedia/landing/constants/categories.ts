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

const sectionHref = (section: GuonopediaSectionKey, href: string) =>
  isGuonopediaSectionEnabled(section) ? href : undefined;

export const guonopediaCategories: GuonopediaCategory[] = [
  {
    titleKey: "urhoboDictionary",
    descriptionKey: "dictionaryDescription",
    icon: IconBook,
    iconBg: "#59431B",
    href: sectionHref("dictionary", "/dashboard/dictionary"),
    isReady: isGuonopediaSectionEnabled("dictionary"),
    countLabel: "entries",
  },
  {
    titleKey: "names",
    descriptionKey: "namesDescription",
    icon: IconUser,
    iconBg: "#FF9448",
    href: sectionHref("names", "/dashboard/names"),
    isReady: isGuonopediaSectionEnabled("names"),
    countLabel: "names",
  },
  {
    titleKey: "notableFigures",
    descriptionKey: "notableUrhoboLeaders",
    icon: IconStar,
    iconBg: "#0D4D4D",
    href: sectionHref("figures", "/dashboard/figures"),
    isReady: isGuonopediaSectionEnabled("figures"),
    countLabel: "figures",
  },
  {
    titleKey: "places",
    descriptionKey: "placesDescription",
    icon: IconMapPin,
    iconBg: "#9748FF",
    href: sectionHref("places", "/dashboard/places"),
    isReady: isGuonopediaSectionEnabled("places"),
    countLabel: "placesCount",
  },
  {
    titleKey: "customAndTradition",
    descriptionKey: "customAndTraditionDescription",
    icon: IconPalette,
    iconBg: "#E85D75",
    href: sectionHref("customs", "/dashboard/customs"),
    isReady: isGuonopediaSectionEnabled("customs"),
  },
  {
    titleKey: "folktales",
    descriptionKey: "folktalesDescription",
    icon: IconBook2,
    iconBg: "#2E7D32",
    href: sectionHref("folktales", "/dashboard/folktales"),
    isReady: isGuonopediaSectionEnabled("folktales"),
  },
  {
    titleKey: "expressions",
    descriptionKey: "expressionsDescription",
    icon: IconMessage,
    iconBg: "#1565C0",
    href: sectionHref("expressions", "/dashboard/expressions"),
    isReady: isGuonopediaSectionEnabled("expressions"),
  },
];
