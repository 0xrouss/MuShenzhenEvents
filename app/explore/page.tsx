import type { Metadata } from "next";
import { getRequestLanguage } from "../../lib/request-language";
import { ExploreGuide } from "./explore-guide";
import { guideText } from "./recommendations";

export async function generateMetadata(): Promise<Metadata> {
  const text = guideText[await getRequestLanguage()];
  return { title: `${text.title} | muShenzhen`, description: text.intro };
}

export default function ExplorePage() {
  return <ExploreGuide />;
}
