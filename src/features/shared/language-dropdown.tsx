"use client";

import { useEffect, useRef, useState } from "react";
import { Check, ChevronDown } from "lucide-react";
import { useTranslation } from "react-i18next";

import { cn } from "@/lib/utils";
import { useLanguageSwitch, type Language } from "./use-language-switch";

const OPTIONS: { value: Language; label: string; short: string }[] = [
  { value: "en", label: "English", short: "ENG" },
  { value: "urhobo", label: "Urhobo", short: "URH" },
];

export type LanguageDropdownTone = "light" | "dark";

const TONES: Record<
  LanguageDropdownTone,
  { trigger: string; menu: string; option: string; selected: string }
> = {
  light: {
    trigger:
      "text-[#212529] hover:bg-[#212529]/10 focus-visible:ring-[#212529]/35",
    menu: "border-[#212529]/15 bg-white text-[#212529] shadow-xl",
    option: "hover:bg-[#212529]/8",
    selected: "bg-[#212529]/8",
  },
  dark: {
    trigger:
      "text-[#FBEDCA] hover:bg-[#FBEDCA]/10 focus-visible:ring-[#FBEDCA]/50",
    menu: "border-[#FBEDCA]/20 bg-[#2C3034] text-[#FBEDCA] shadow-xl",
    option: "hover:bg-[#FBEDCA]/10",
    selected: "bg-[#FBEDCA]/10",
  },
};

interface LanguageDropdownProps {
  tone?: LanguageDropdownTone;
  className?: string;
}

/**
 * Compact language picker: a single "URH"/"ENG" trigger that expands into the
 * full list. Used by surfaces that need the current language at a glance
 * rather than the always-visible segmented control.
 */
export function LanguageDropdown({
  tone = "light",
  className,
}: LanguageDropdownProps) {
  const { t } = useTranslation("common");
  const { language, changeLanguage } = useLanguageSwitch();
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const active = OPTIONS.find((option) => option.value === language) ?? OPTIONS[1];
  const styles = TONES[tone];

  useEffect(() => {
    if (!open) return;

    const handlePointerDown = (event: PointerEvent) => {
      if (!containerRef.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  return (
    <div ref={containerRef} className={cn("relative", className)}>
      <button
        type="button"
        onClick={() => setOpen((current) => !current)}
        aria-expanded={open}
        aria-haspopup="listbox"
        className={cn(
          "inline-flex h-9 items-center gap-1.5 rounded-full px-3 text-[11px] font-semibold uppercase tracking-[0.16em] transition-colors focus-visible:outline-none focus-visible:ring-2",
          styles.trigger,
        )}
      >
        {active.short}
        <ChevronDown
          aria-hidden="true"
          className={cn(
            "h-3.5 w-3.5 transition-transform duration-200",
            open && "rotate-180",
          )}
        />
      </button>

      {open && (
        <div
          role="listbox"
          aria-label={t("language")}
          className={cn(
            "absolute right-0 z-30 mt-2 w-44 overflow-hidden rounded-xl border p-1",
            styles.menu,
          )}
        >
          {OPTIONS.map((option) => {
            const isSelected = option.value === language;

            return (
              <button
                key={option.value}
                type="button"
                role="option"
                aria-selected={isSelected}
                onClick={() => {
                  changeLanguage(option.value);
                  setOpen(false);
                }}
                className={cn(
                  "flex w-full items-center justify-between gap-3 rounded-lg px-3 py-2 text-left text-sm transition-colors",
                  styles.option,
                  isSelected && styles.selected,
                )}
              >
                <span className="flex flex-col leading-tight">
                  <span className="font-medium">{option.label}</span>
                  <span className="text-[10px] uppercase tracking-[0.16em] opacity-60">
                    {option.short}
                  </span>
                </span>
                {isSelected && (
                  <Check aria-hidden="true" className="h-4 w-4 shrink-0" />
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
