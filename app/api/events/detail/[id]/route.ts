import { getEventDetails } from "../../../../../lib/events/details";

export async function GET(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const detail = await getEventDetails(id);
  return detail ? Response.json(detail) : Response.json({ error: "Event not found" }, { status: 404 });
}
