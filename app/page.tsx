import { connection } from "next/server";
import { Suspense } from "react";
import { getEvents, hasAvailableSource } from "../lib/events";
import { shenzhenDay } from "../lib/events/days";
import { RouteLoading } from "./route-loading";
import { RouteTransition } from "./route-transition";
import { Schedule } from "./schedule";
import { ScheduleHero } from "./site-chrome";

async function ScheduleContent() {
  await connection();
  const feed = await getEvents();
  const today = shenzhenDay(Date.now());
  const feedKey = [feed.sources.luma?.fetchedAt, feed.sources.sola?.fetchedAt].join("/");
  return <Schedule key={feedKey} initialFeed={hasAvailableSource(feed) ? feed : null} initialDay={today} />;
}

export default function HomePage() {
  return (
    <RouteTransition>
      <div className="shell main-content">
        <ScheduleHero />
        <Suspense fallback={<RouteLoading events />}>
          <ScheduleContent />
        </Suspense>
      </div>
    </RouteTransition>
  );
}
