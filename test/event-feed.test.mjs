import assert from "node:assert/strict";
import { test } from "node:test";
import feed from "../data/event-feed.json" with { type: "json" };
import archive from "../data/event-text.json" with { type: "json" };
import { localizeLocation, splitDescription, splitTitle } from "../lib/events/localize-text.ts";

test("saved events have English and Chinese text matching the schedule's localization rules", () => {
  const ids = new Set();
  for (const event of feed.events) {
    assert.deepEqual(event.locations, localizeLocation(event.location), event.id);
    assert.deepEqual(event.titles, splitTitle(event.title), event.id);
    if (event.location) assert.ok(event.locations.en?.trim() && event.locations.zh?.trim(), event.id);
    for (const listing of event.listings) {
      assert.ok(!ids.has(listing.id), `Duplicate listing ${listing.id}`);
      ids.add(listing.id);
      const record = archive[listing.url];
      assert.ok(record, listing.url);
      assert.deepEqual(record.titles, splitTitle(listing.title), listing.url);
      const hasDescription = Object.values(splitDescription(record.original.description)).some(Boolean);
      for (const language of ["en", "zh"]) {
        assert.ok(record.titles[language]?.trim(), `${listing.url} · ${language} title`);
        if (hasDescription) assert.ok(record.descriptions[language]?.trim(), `${listing.url} · ${language} description`);
      }
    }
  }
});
