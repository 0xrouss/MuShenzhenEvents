import assert from "node:assert/strict";
import { test } from "node:test";
import { fetchOriginalListingText } from "../lib/events/listing-text.ts";

test("Luma imports published registration availability even when ticket inventory is still available", async ({ mock }) => {
  const cases = [
    { availability: "sold-out", waitlist: false, closed: true },
    { availability: "open", waitlist: false, closed: false },
    { availability: "waitlist", waitlist: true, closed: false },
    { availability: undefined, waitlist: false, closed: undefined },
  ];

  mock.method(globalThis, "fetch", async (url) => {
    const { availability, waitlist } = cases[Number(url.pathname.slice(1))];
    const data = {
      registration_availability: availability,
      waitlist_active: waitlist,
      has_available_ticket_types: true,
      sold_out: false,
    };
    const nextData = { props: { pageProps: { initialData: { data } } } };
    return new Response(`
      <script type="application/ld+json">{"@type":"Event","name":"Workshop","eventStatus":"https://schema.org/EventScheduled"}</script>
      <script id="__NEXT_DATA__">${JSON.stringify(nextData)}</script>
    `);
  });

  for (const [index, { availability, closed }] of cases.entries()) {
    const listing = await fetchOriginalListingText({ source: "luma", url: `https://luma.com/${index}` });
    assert.equal(listing.registrationClosed, closed, availability ?? "missing availability");
  }
});

test("Sola imports full sessions as closed when no waitlist is offered", async ({ mock }) => {
  const cases = [
    { full: true, waitlist: false, closed: true },
    { full: true, waitlist: true, closed: false },
    { full: false, waitlist: false, closed: false },
    { full: true, waitlist: undefined, closed: undefined },
  ];
  mock.method(globalThis, "fetch", async (url) => {
    const { full, waitlist } = cases[Number(new URL(url).pathname.split("/").pop())];
    return Response.json({
      title: "Workshop",
      status: "published",
      registration_full: full,
      waitlist_enabled: waitlist,
    });
  });

  for (const [index, { full, waitlist, closed }] of cases.entries()) {
    const listing = await fetchOriginalListingText({ source: "sola", url: `https://sola.day/event/detail/${index}` });
    assert.equal(listing.registrationClosed, closed, `full=${full}, waitlist=${waitlist}`);
  }
});
