import type { Metadata } from "next";
import { connection } from "next/server";
import { Suspense } from "react";
import { shenzhenDay } from "../../../lib/events/days";
import { getRequestLanguage } from "../../../lib/request-language";
import { RouteLoading } from "../../route-loading";
import { RouteTransition } from "../../route-transition";
import { upcomingMakerDays } from "./events";
import { MakerAgenda, MakerAgendaBack, MakerAgendaHero } from "./maker-agenda";
import { makerText } from "./messages";

export async function generateMetadata(): Promise<Metadata> {
  const text = makerText[await getRequestLanguage()];
  return { title: text.title, description: text.intro };
}

async function MakerAgendaContent() {
  await connection();
  return <MakerAgenda days={upcomingMakerDays(shenzhenDay(Date.now()))} />;
}

export default function MakerEventsPage() {
  return (
    <RouteTransition>
      <div className="shell main-content">
        <Suspense><MakerAgendaBack /></Suspense>
        <MakerAgendaHero />
        <Suspense fallback={<RouteLoading events />}><MakerAgendaContent /></Suspense>
      </div>
    </RouteTransition>
  );
}
