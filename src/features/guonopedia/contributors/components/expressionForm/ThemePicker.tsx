"use client";

import { useTranslation } from "react-i18next";
import {
	IconAlertTriangle,
	IconCheck,
	IconLoader2,
	IconTags,
} from "@tabler/icons-react";
import { cn } from "@/lib/utils";
import { getExpressionLanguageFromLocale } from "@/features/guonopedia/expressions/utils";
import { useGetExpressionThemesQuery } from "../../api/expressionEndpoints";
import type { ExpressionDraftController } from "../../expressionForm/useExpressionDraft";
import { SectionHeading } from "./ui";

/**
 * Theme catalog picker. The API returns only active themes, localised through
 * `lang`, so no client-side filtering or hardcoded list is needed.
 */
export function ThemePicker({ draft }: { draft: ExpressionDraftController }) {
	const { t, i18n } = useTranslation("common");
	const language = getExpressionLanguageFromLocale(i18n.language);
	const { data, isLoading, isError, refetch } =
		useGetExpressionThemesQuery(language);
	const { form, toggleTheme } = draft;
	const themes = data ?? [];

	return (
		<section className="flex flex-col gap-4">
			<SectionHeading
				icon={IconTags}
				title={t("expressionThemesTitle")}
				hint={t("expressionThemesHint")}
				badge={t("expressionThemesRequiredBadge")}
			/>

			{isLoading && (
				<div className="flex items-center gap-2 py-3 text-sm text-primary/60">
					<IconLoader2 className="h-4 w-4 animate-spin" />
					{t("loading")}
				</div>
			)}

			{!isLoading && isError && (
				<div className="flex flex-wrap items-center gap-3 rounded-2xl border border-primary/20 bg-secondary-foreground/10 px-4 py-3 text-xs text-primary/75">
					<span className="flex items-center gap-1.5">
						<IconAlertTriangle className="h-4 w-4" />
						{t("expressionThemesUnavailable")}
					</span>
					<button
						type="button"
						onClick={() => refetch()}
						className="rounded-full border border-primary/30 bg-secondary-foreground/5 px-3 py-1 font-semibold"
					>
						{t("tryAgain")}
					</button>
				</div>
			)}

			{!isLoading && !isError && themes.length === 0 && (
				<p className="rounded-2xl border border-dashed border-primary/20 bg-secondary-foreground/5 px-4 py-3 text-sm text-primary/60">
					{t("expressionNoThemes")}
				</p>
			)}

			{!isLoading && !isError && themes.length > 0 && (
				<>
					<div className="flex flex-wrap gap-2">
						{themes.map((theme) => {
							const selected = form.themeIds.includes(theme.id);
							const label =
								theme.name ?? theme.slug ?? theme.id;

							return (
								<button
									key={theme.id}
									type="button"
									onClick={() => toggleTheme(theme.id)}
									aria-pressed={selected}
									className={cn(
										"inline-flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-semibold transition-all",
										selected
											? "border-primary bg-primary text-base-yellow shadow-sm shadow-primary/20"
											: "border-dashed border-primary/25 bg-secondary-foreground/5 text-primary hover:border-primary/50 hover:bg-secondary-foreground/10",
									)}
								>
									{selected ? (
										<IconCheck className="h-3.5 w-3.5" />
									) : (
										<span className="h-1.5 w-1.5 rounded-full bg-primary/30" />
									)}
									{label}
								</button>
							);
						})}
					</div>
					<p className="text-xs text-primary/55">
						{t("expressionThemesSelected", {
							count: form.themeIds.length,
						})}
					</p>
				</>
			)}
		</section>
	);
}
