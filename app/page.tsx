import { Schedule } from "./schedule";
import { ScheduleHero } from "./site-chrome";

export default function HomePage() {
  return (
    <main id="main-content" className="shell main-content" tabIndex={-1}>
      <ScheduleHero />
      <Schedule />
    </main>
  );
}
