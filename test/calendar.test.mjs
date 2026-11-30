import assert from "node:assert/strict";
import { test } from "node:test";
import { buildCalendarLayout } from "../lib/events/calendar.ts";

function session(id, day, start, end) {
  return {
    id,
    firstDay: day,
    lastDay: day,
    startAt: new Date(`${day}T${start}:00+08:00`).toISOString(),
    endAt: new Date(`${day}T${end}:00+08:00`).toISOString(),
    allDay: false,
  };
}

test("overlapping sessions fit side by side and a session at an earlier one's end can reuse its lane", () => {
  const day = "2026-12-08";
  const nextDay = "2026-12-09";
  const layout = buildCalendarLayout([day, nextDay], [
    session("after", day, "12:00", "13:00"),
    session("continuous", day, "10:30", "12:00"),
    session("first", day, "10:00", "11:00"),
    session("adjacent", day, "11:00", "11:30"),
    session("next-day", nextDay, "10:30", "12:00"),
  ]);
  const blocks = new Map(layout.timed[0].map((block) => [block.event.id, block]));
  const first = blocks.get("first");
  const continuous = blocks.get("continuous");
  const adjacent = blocks.get("adjacent");

  assert.deepEqual(layout.hours, [10, 11, 12]);
  assert.equal(first.start, 10 * 60);
  assert.equal(continuous.start, 10 * 60 + 30);
  assert.equal(first.end, adjacent.start);
  assert.equal(first.laneCount, 2);
  assert.equal(continuous.laneCount, 2);
  assert.equal(adjacent.laneCount, 2);
  assert.notEqual(first.lane, continuous.lane);
  assert.notEqual(adjacent.lane, continuous.lane);
  assert.equal(blocks.get("after").laneCount, 1);
  assert.equal(layout.timed[1][0].laneCount, 1);
});

test("a multi-day event appears once above the hours and spans only its visible days", () => {
  const program = {
    id: "program",
    firstDay: "2026-12-05",
    lastDay: "2026-12-08",
    startAt: "2026-12-04T16:00:00.000Z",
    endAt: "2026-12-08T16:00:00.000Z",
    allDay: true,
  };
  const layout = buildCalendarLayout(["2026-12-07", "2026-12-08", "2026-12-09"], [program]);

  assert.deepEqual(layout.extended.map(({ event, start, end }) => [event.id, start, end]), [["program", 0, 2]]);
  assert.equal(layout.timed.flat().length, 0);

  const upcoming = buildCalendarLayout(
    ["2026-12-06", "2026-12-07", "2026-12-08", "2026-12-09"],
    [program, session("finished", "2026-12-06", "10:00", "11:00")],
    "2026-12-07",
  );
  assert.deepEqual(upcoming.extended.map(({ event, start, end }) => [event.id, start, end]), [["program", 1, 3]]);
  assert.equal(upcoming.timed.flat().length, 0);
});
