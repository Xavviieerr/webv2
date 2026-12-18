"use client";

import { useTranslation } from "react-i18next";
import { IconBook2 } from "@tabler/icons-react";
import { cn } from "@/lib/utils";
import { Field, inputClassName } from "./fields";
import { FolktaleOriginPicker } from "./FolktaleOriginPicker";
import { Panel, SectionHeading } from "./ui";

interface OriginFolktalePanelProps {
	originFolktaleId: string;
	originNote: string;
	onOriginFolktaleChange: (folktaleId: string) => void;
	onOriginNoteChange: (note: string) => void;
}

/**
 * Optional origin metadata for an expression: a published folktale picked
 * through the searchable picker, plus a free-form source note.
 */
export function OriginFolktalePanel({
	originFolktaleId,
	originNote,
	onOriginFolktaleChange,
	onOriginNoteChange,
}: OriginFolktalePanelProps) {
	const { t } = useTranslation("common");

	return (
		<Panel>
			<SectionHeading
				icon={IconBook2}
				title={t("expressionOriginTitle")}
				hint={t("expressionOriginHint")}
				badge={t("optional")}
			/>

			<Field
				id="expression-origin-folktale"
				label={t("expressionOriginFolktaleLabel")}
				optional
				hint={t("expressionOriginFolktaleHint")}
			>
				<FolktaleOriginPicker
					id="expression-origin-folktale"
					value={originFolktaleId}
					onChange={onOriginFolktaleChange}
				/>
			</Field>

			<Field
				id="expression-origin-note"
				label={t("sourceNoteLabel")}
				optional
				hint={t("expressionOriginNoteHint")}
			>
				<textarea
					id="expression-origin-note"
					rows={3}
					value={originNote}
					onChange={(event) => onOriginNoteChange(event.target.value)}
					placeholder={t("expressionOriginNotePlaceholder")}
					className={cn(inputClassName(), "resize-y")}
				/>
			</Field>
		</Panel>
	);
}
