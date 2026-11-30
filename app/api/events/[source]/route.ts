import { eventsResponse } from "../../../../lib/events";

export async function GET(_request: Request, { params }: { params: Promise<{ source: string }> }) {
  const { source } = await params;
  if (source !== "luma" && source !== "sola") {
    return Response.json({ error: "Unknown event source" }, { status: 404 });
  }

  return eventsResponse([source]);
}
