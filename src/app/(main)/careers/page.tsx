import Careers from "@/components/landingPage/careers";
import { ComingSoonPage } from "@/components/coming-soon/ComingSoonPage";
import { CONTRIBUTOR_PROGRAM_ENABLED } from "@/features/guonopedia/constants/availability";
import { buildNoIndexMetadata } from "@/lib/seo";

// The contributor programme is paused, so this route shows a coming-soon page.
export const metadata = buildNoIndexMetadata("Contributors");

export default function Page() {
  if (!CONTRIBUTOR_PROGRAM_ENABLED) {
    return (
      <ComingSoonPage
        titleKey="contributorHubTitle"
        descriptionKey="contributorProgramDescription"
        backHref="/home"
        backLabelKey="back"
      />
    );
  }

  return <Careers />;
}
