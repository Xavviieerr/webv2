import { ClassesPage } from "@/features/classes";
import { CLASS_FAQS } from "@/features/classes/constants/faqs";
import { buildPageMetadata } from "@/lib/seo";
import enCommon from "../../../../public/locales/en/common.json";

export const metadata = buildPageMetadata({
	title: "Urhobo Classes — Learn with Vetted Coaches",
	description:
		"Learn Urhobo with vetted coaches. Personal classes, flexible packages and a free placement call.",
	path: "/classes",
});

const faqJsonLd = {
	"@context": "https://schema.org",
	"@type": "FAQPage",
	mainEntity: CLASS_FAQS.map((faq) => ({
		"@type": "Question",
		name: enCommon[faq.questionKey as keyof typeof enCommon],
		acceptedAnswer: {
			"@type": "Answer",
			text: enCommon[faq.answerKey as keyof typeof enCommon],
		},
	})),
};

export default function ClassesRoutePage() {
	return (
		<>
			<script
				type="application/ld+json"
				dangerouslySetInnerHTML={{
					__html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c"),
				}}
			/>
			<ClassesPage />
		</>
	);
}
