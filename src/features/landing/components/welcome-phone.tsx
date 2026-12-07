import Image from "next/image";

import { cn } from "@/lib/utils";
import { WELCOME_PALETTE } from "../constants/landing-palette";
import type { WelcomeTheme } from "../constants/landing-theme";

interface WelcomePhoneProps {
  theme: WelcomeTheme;
  className?: string;
  priority?: boolean;
}

/**
 * The supplied phone mockup. Transparent PNG, so it sits on either surface
 * without a backing plate; only the drop shadow changes per theme.
 */
export function WelcomePhone({ theme, className, priority }: WelcomePhoneProps) {
  const palette = WELCOME_PALETTE[theme];

  return (
    <Image
      src="/guono-phone.png"
      alt="The Guọnọ app showing the create-account screen"
      width={1088}
      height={1631}
      sizes="(max-width: 767px) 160px, (max-width: 1023px) 240px, 320px"
      priority={priority}
      className={cn("h-auto w-full select-none", palette.phoneShadow, className)}
    />
  );
}
