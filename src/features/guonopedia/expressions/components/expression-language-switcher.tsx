"use client";

import { useTranslation } from "react-i18next";
import { IconLoader2 } from "@tabler/icons-react";
import { cn } from "@/lib/utils";
import {
	getExpressionLanguageLabelKey,
} from "../constants";

/**
 * Reader language switcher. Only languages the API reported as available are
 * offered, so switching can never produce a 400 for an untranslated language.
 */
export function ExpressionLanguageSwitcher({
	languages,
	activeLanguage,
	onChange,
	isSwitching,
}: {
	languages: string[];
	activeLanguage: string;
	onChange: (language: string) => void;
	isSwitching?: boolean;
}) {
	const { t } = useTranslation("common");

	if (languages.length <= 1) return null;

	return (
		<div className="flex flex-wrap items-center gap-2">
			<span className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary/55">
				{t("expressionLanguageLabel")}
				{isSwitching && <IconLoader2 className="h-3.5 w-3.5 animate-spin" />}
			</span>
			{languages.map((language) => {
				const isActive = language === activeLanguage;
				return (
					<button
						key={language}
						type="button"
						aria-pressed={isActive}
						disabled={isActive || isSwitching}
						onClick={() => onChange(language)}
						className={cn(
							"rounded-full border px-3 py-1 text-xs font-semibold transition-colors",
							isActive
								? "border-primary bg-primary text-base-yellow"
								: "border-dashed border-primary/25 bg-secondary-foreground/5 text-primary hover:border-primary/50 disabled:opacity-60",
						)}
					>
						{t(getExpressionLanguageLabelKey(language))}
					</button>
				);
			})}
		</div>
	);
}
