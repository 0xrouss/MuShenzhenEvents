import { eventsResponse } from "../../../lib/events";

export function GET() {
  return eventsResponse(["luma", "sola"]);
}
