import { GuonopediaWordDetail } from "@/features/guonopedia/search/GuonopediaWordDetail";
import { buildNoIndexMetadata } from "@/lib/seo";

// Dictionary word pages are currently rendered client-side from an API query.
// Keep them out of the index and sitemap until their content is server-rendered.
export const metadata = buildNoIndexMetadata("Urhobo Word");

const GuonopediaWordPage = async ({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ otaWord?: string }>;
}) => {
  const slug = (await params).slug;
  const otaWord = (await searchParams).otaWord;
  return <GuonopediaWordDetail slug={slug} otaWord={otaWord} />;
};

export default GuonopediaWordPage;
