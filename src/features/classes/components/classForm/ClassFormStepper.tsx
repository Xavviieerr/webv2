"use client";

import { useTranslation } from "react-i18next";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";
import { STEP_KEYS } from "../../hooks/useClassApplicationForm";
import type { ClassApplicationStep } from "../../hooks/useClassApplicationForm";

export function ClassFormStepper({
	step,
	onMoveTo,
}: {
	step: ClassApplicationStep;
	onMoveTo: (step: ClassApplicationStep) => void;
}) {
	const { t } = useTranslation("common");

	return (
		<div className="mt-5 grid grid-cols-3 gap-2">
			{([1, 2, 3] as ClassApplicationStep[]).map((index) => {
				const active = step === index;
				const done = step > index;
				return (
					<button
						key={index}
						type="button"
						onClick={() => {
							if (done) onMoveTo(index);
						}}
						disabled={!done}
						aria-current={active ? "step" : undefined}
						className={cn(
							"flex items-center gap-2 rounded-xl px-2.5 py-2.5 text-left transition-colors sm:px-3",
							active
								? "bg-[#02474F] text-white"
								: done
									? "bg-white/70 text-[#02474F]"
									: "bg-white/40 text-[#1A4349]/50",
						)}
					>
						<span
							className={cn(
								"flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[11px] font-bold",
								active
									? "bg-white text-[#02474F]"
									: done
										? "bg-[#02474F] text-white"
										: "bg-white text-[#1A4349]/40",
							)}
						>
							{done ? <Check className="h-3 w-3" /> : index}
						</span>
						<span className="hidden truncate text-xs font-semibold sm:block">
							{t(STEP_KEYS[index])}
						</span>
					</button>
				);
			})}
		</div>
	);
}
