"use client";

import { useEffect, useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import {
	IconAlertTriangle,
	IconLink,
	IconLoader2,
	IconPlus,
	IconSearch,
	IconTrash,
	IconX,
} from "@tabler/icons-react";
import { cn } from "@/lib/utils";
import {
	EXPRESSION_RELATION_TYPE_OPTIONS,
	getExpressionKindLabelKey,
} from "@/features/guonopedia/expressions/constants";
import { useGetPublishedExpressionsQuery } from "../../api/expressionEndpoints";
import type { ExpressionDraftController } from "../../expressionForm/useExpressionDraft";
import { ExpressionRelationTarget } from "@/features/guonopedia/expressions/components/expression-relation-target";
import { ExpressionSelect, inputClassName } from "./fields";
import { SectionHeading } from "./ui";

interface RelationPickerProps {
	draft: ExpressionDraftController;
	/** The draft's own id, excluded from search results while editing. */
	expressionId?: string;
}

/**
 * Relations can only point at live entries, so this searches the public list
 * endpoint. Existing relations are immutable server-side (only add/remove);
 * their type and note are shown but locked.
 */
export function RelationPicker({ draft, expressionId }: RelationPickerProps) {
	const { t } = useTranslation("common");
	const { form, addRelation, updateRelation, removeRelation, relationErrors } =
		draft;
	const [search, setSearch] = useState("");
	const [debounced, setDebounced] = useState("");
	const [isOpen, setIsOpen] = useState(false);

	useEffect(() => {
		const timer = window.setTimeout(() => setDebounced(search.trim()), 300);
		return () => window.clearTimeout(timer);
	}, [search]);

	const { data, isFetching, isError } = useGetPublishedExpressionsQuery(
		{ search: debounced, page: 1, limit: 5 },
		{ skip: debounced.length < 2 },
	);

	const selectedIds = useMemo(
		() => new Set(form.relations.map((relation) => relation.relatedExpressionId)),
		[form.relations],
	);

	const results = useMemo(() => {
		return (data?.items ?? []).filter(
			(item) => item.id !== expressionId && !selectedIds.has(item.id),
		);
	}, [data?.items, expressionId, selectedIds]);

	const addResult = (id: string, text: string) => {
		addRelation({
			relatedExpressionId: id,
			relatedText: text,
			relationType: "related",
			note: "",
		});
		setSearch("");
		setDebounced("");
		setIsOpen(false);
	};

	return (
		<section className="flex flex-col gap-4">
			<SectionHeading
				icon={IconLink}
				title={t("expressionRelationsTitle")}
				hint={t("expressionRelationsHint")}
				badge={t("optional")}
			/>

			{form.relations.length > 0 && (
				<div className="flex flex-col gap-3">
					{form.relations.map((relation, index) => {
						const locked = Boolean(relation.id);

						return (
							<div
								key={`${relation.relatedExpressionId}-${index}`}
								className="flex flex-col gap-3 rounded-2xl border border-primary/20 bg-secondary-foreground/5 p-4"
							>
								<div className="flex items-start justify-between gap-3">
									<div className="flex flex-col gap-0.5">
										<span className="text-[10px] font-bold uppercase tracking-[0.14em] text-primary/45">
											{t(
												"expressionRelatedEntryLabel",
											)}
										</span>
										<span className="break-words text-sm font-medium text-primary [overflow-wrap:anywhere]">
											<ExpressionRelationTarget
												expressionId={
													relation.relatedExpressionId
												}
												text={relation.relatedText}
											/>
										</span>
									</div>
									<button
										type="button"
										onClick={() => removeRelation(index)}
										aria-label={t("removeLabel")}
										className="inline-flex shrink-0 items-center gap-1 rounded-full border border-red-200 bg-red-50 px-2.5 py-1 text-[11px] font-semibold text-red-600 transition-colors hover:bg-red-100"
									>
										<IconTrash className="h-3.5 w-3.5" />
										{t("removeLabel")}
									</button>
								</div>

								<div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
									<div className="flex flex-col gap-1.5">
										<span className="text-xs font-semibold text-primary/70">
											{t(
												"expressionRelationTypeLabel",
											)}
										</span>
										<ExpressionSelect
											id={`expression-relation-type-${index}`}
											value={relation.relationType}
											placeholder={t(
												"expressionRelationTypeLabel",
											)}
											options={EXPRESSION_RELATION_TYPE_OPTIONS.map(
												(option) => ({
													value: option.value,
													label: t(option.labelKey),
												}),
											)}
											onChange={(value) =>
												updateRelation(index, {
													relationType: value,
												})
											}
											disabled={locked}
										/>
									</div>

									<div className="flex flex-col gap-1.5">
										<span className="text-xs font-semibold text-primary/70">
											{t(
												"expressionRelationNoteLabel",
											)}
										</span>
										<input
											id={`expression-relation-note-${index}`}
											value={relation.note}
											disabled={locked}
											onChange={(event) =>
												updateRelation(index, {
													note: event.target.value,
												})
											}
											placeholder={t(
												"expressionRelationNotePlaceholder",
											)}
											className={cn(
												inputClassName(),
												locked &&
													"cursor-not-allowed opacity-60",
											)}
										/>
									</div>
								</div>

								{relationErrors[`relation-${index}-target`] && (
									<p className="text-xs font-medium text-red-600">
										{t(
											relationErrors[
												`relation-${index}-target`
											],
										)}
									</p>
								)}
								{relationErrors[`relation-${index}-type`] && (
									<p className="text-xs font-medium text-red-600">
										{t(
											relationErrors[
												`relation-${index}-type`
											],
										)}
									</p>
								)}

								{locked && (
									<p className="text-[11px] text-primary/50">
										{t("expressionExistingRelationLocked")}
									</p>
								)}
							</div>
						);
					})}
				</div>
			)}

			<div className="relative flex flex-col gap-2">
				<label
					htmlFor="expression-relation-search"
					className="text-sm font-semibold text-primary"
				>
					{t("expressionRelationSearchLabel")}
				</label>
				<div className="relative">
					<IconSearch className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-primary/35" />
					<input
						id="expression-relation-search"
						value={search}
						onChange={(event) => {
							setSearch(event.target.value);
							setIsOpen(true);
						}}
						onFocus={() => setIsOpen(true)}
						placeholder={t("expressionRelationSearchPlaceholder")}
						className={cn(inputClassName(), "pl-11 pr-11")}
					/>
					{search && (
						<button
							type="button"
							onClick={() => {
								setSearch("");
								setDebounced("");
							}}
							aria-label={t("clearAll")}
							className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-full p-1 text-primary/50 transition-colors hover:bg-primary/10"
						>
							<IconX className="h-4 w-4" />
						</button>
					)}
				</div>

				{isOpen && debounced.length >= 2 && (
					<div className="overflow-hidden rounded-2xl border border-primary/10 bg-[#F2FEFF] shadow-xl shadow-primary/10">
						{isFetching && (
							<div className="flex items-center gap-2 px-4 py-3 text-xs text-primary/60">
								<IconLoader2 className="h-4 w-4 animate-spin" />
								{t("loading")}
							</div>
						)}

						{!isFetching && isError && (
							<div className="flex items-center gap-2 px-4 py-3 text-xs text-red-700">
								<IconAlertTriangle className="h-4 w-4" />
								{t("expressionRelationSearchFailed")}
							</div>
						)}

						{!isFetching && !isError && results.length === 0 && (
							<div className="px-4 py-3 text-xs text-primary/60">
								{t("expressionRelationNoResults")}
							</div>
						)}

						{!isFetching &&
							!isError &&
							results.map((item) => (
								<button
									key={item.id}
									type="button"
									onClick={() => addResult(item.id, item.text)}
									className="flex w-full items-start justify-between gap-3 border-b border-primary/5 px-4 py-2.5 text-left transition-colors last:border-b-0 hover:bg-secondary-foreground/20"
								>
									<div className="flex min-w-0 flex-col gap-0.5">
										<span className="truncate text-sm font-medium text-primary">
											{item.text}
										</span>
										<span className="text-[11px] text-primary/50">
											{t(
												getExpressionKindLabelKey(
													item.kind,
												),
											)}
										</span>
									</div>
									<IconPlus className="mt-0.5 h-4 w-4 shrink-0 text-primary/40" />
								</button>
							))}
					</div>
				)}

				<p className="text-xs text-primary/55">
					{t("expressionRelationSearchHint")}
				</p>
			</div>
		</section>
	);
}
