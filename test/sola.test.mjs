import assert from "node:assert/strict";
import { test } from "node:test";
import { fetchSolaEvents } from "../lib/events/sola.ts";

test("overlapping Sola pages recover skipped sessions without duplicating or publishing unlisted events", async (t) => {
  const row = (id, visibility = "normal") => ({
    id, title: id, group: { name: "mushenzhen" }, visibility, status: "published",
    start_time: "2026-12-11T06:00:00Z", end_time: "2026-12-11T08:00:00Z",
  });
  const all = [row("first"), row("second"), row("sprint"), row("private", "unlisted")];
  let requests = 0;
  t.mock.method(globalThis, "fetch", async (url) => {
    const query = new URL(url).searchParams;
    if (!query.has("group_id")) return Response.json({});
    const page = Number(query.get("page"));
    const retry = ++requests > 2;
    const data = retry ? all : page === 1 ? [all[0], all[1]] : [all[1], all[3]];
    return Response.json({ data, meta: { page, total: all.length, next_page: !retry && page === 1 ? 2 : null } });
  });

  const events = await fetchSolaEvents();
  assert.deepEqual(events.map(({ id }) => id), ["sola:first", "sola:second", "sola:sprint"]);
});
