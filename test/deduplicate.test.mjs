import assert from "node:assert/strict";
import { test } from "node:test";
import { deduplicateEvents } from "../lib/events/deduplicate.ts";

function listing(source, id, title, overrides = {}) {
  return {
    id: `${source}:${id}`,
    source,
    title,
    startAt: "2026-11-29T06:00:00.000Z",
    endAt: "2026-11-29T10:00:00.000Z",
    allDay: false,
    status: "scheduled",
    location: null,
    imageUrl: null,
    url: source === "luma" ? `https://luma.com/${id}` : `https://sola.day/event/detail/${id}`,
    ...overrides,
  };
}

test("the opening ceremony is listed once with both original links and times", () => {
  const luma = listing("luma", "evt-4IprTjPuE6vfuLX", "muShenzhen Opening｜来深圳，造未来", {
    url: "https://luma.com/the-ilxz",
  });
  const sola = listing("sola", "3n32ef4wgkyfj", "开幕仪式 / Opening Ceremony", {
    endAt: "2026-11-29T08:30:00.000Z",
  });

  const events = deduplicateEvents([sola, luma]);
  assert.equal(events.length, 1);
  assert.deepEqual(events[0].listings.map(({ url, endAt }) => [url, endAt]), [
    ["https://luma.com/the-ilxz", "2026-11-29T10:00:00.000Z"],
    ["https://sola.day/event/detail/3n32ef4wgkyfj", "2026-11-29T08:30:00.000Z"],
  ]);
});

test("bilingual titles match without merging parallel sessions or later occurrences", () => {
  const robotics = listing("luma", "robotics", "DOBOT Robotics Workshop / 越疆机器人工作坊");
  const translation = listing("sola", "robotics-zh", "越疆机器人工作坊 / DOBOT Robotics Workshop");
  const parallel = listing("sola", "ant-talk", "具身原生技术理念 / Embodied-Native Technology Talk");
  const repeat = listing("luma", "robotics-later", robotics.title, {
    startAt: "2026-12-06T06:00:00.000Z",
    endAt: "2026-12-06T10:00:00.000Z",
  });

  const events = deduplicateEvents([robotics, translation, parallel, repeat]);
  assert.deepEqual(events.map(({ listings }) => listings.map(({ url }) => url)), [
    [robotics.url, translation.url], [parallel.url], [repeat.url],
  ]);
});

test("a cross-link can match alternate titles while preserving a separate sub-session", () => {
  const conference = listing("luma", "hardware-playground", "Hardware Playground");
  const alternative = listing("sola", "maker-program", "Maker Program", {
    externalUrl: "https://lu.ma/hardware-playground/?utm_source=calendar",
  });
  const session = listing("sola", "tech-on", "Tech on, life on", {
    startAt: "2026-11-29T07:00:00.000Z",
    endAt: "2026-11-29T09:00:00.000Z",
    externalUrl: conference.url,
  });

  const events = deduplicateEvents([conference, alternative, session]);
  assert.deepEqual(events.map(({ listings }) => listings.map(({ url }) => url)), [
    [conference.url, alternative.url], [session.url],
  ]);
});

test("an ambiguous match keeps every listing available", () => {
  const originals = [
    listing("luma", "meetup", "Hardware Meetup"),
    listing("sola", "meetup-a", "Hardware Meetup"),
    listing("sola", "meetup-b", "Hardware Meetup"),
  ];

  assert.deepEqual(deduplicateEvents(originals).map(({ listings }) => listings.map(({ url }) => url)), [
    [originals[0].url], [originals[1].url], [originals[2].url],
  ]);
});

test("Founders Breakfast keeps its calendar ID while showing the updated Sola talk, poster and room", () => {
  const luma = listing("luma", "evt-Q91PEWCpTbxoM9S", "Coffee Mixer", { location: "Room C", imageUrl: "mixer.jpg" });
  const sola = listing("sola", "3n3o7se3kp2zc", "Founders Breakfast Shenzhen #003", { location: "Room B", imageUrl: "talk.jpg" });
  const events = deduplicateEvents([sola, luma]);
  assert.equal(events.length, 1);
  const [event] = events;
  assert.equal(event.id, luma.id);
  assert.equal(event.title, sola.title);
  assert.equal(event.location, sola.location);
  assert.equal(event.imageUrl, sola.imageUrl);
  assert.deepEqual(event.listings.map(({ title }) => title), [sola.title, luma.title]);
});
