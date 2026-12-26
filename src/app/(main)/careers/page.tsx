import Careers from "@/components/landingPage/careers";
import { ComingSoonPage } from "@/components/coming-soon/ComingSoonPage";
import { CONTRIBUTOR_PROGRAM_ENABLED } from "@/features/guonopedia/constants/availability";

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
