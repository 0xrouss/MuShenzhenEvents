import type { Metadata } from "next";
import { Suspense } from "react";
import { getRequestLanguage } from "../../lib/request-language";
import { RouteLoading } from "../route-loading";
import { RouteTransition } from "../route-transition";
import { ExploreGuide, ExploreHero } from "./explore-guide";
import { guideText } from "./recommendations";

export async function generateMetadata(): Promise<Metadata> {
  const text = guideText[await getRequestLanguage()];
  return { title: text.title, description: text.intro };
}

export default function ExplorePage() {
  return (
    <RouteTransition>
      <div className="shell main-content">
        <ExploreHero />
        <Suspense fallback={<RouteLoading />}><ExploreGuide /></Suspense>
      </div>
    </RouteTransition>
  );
}
