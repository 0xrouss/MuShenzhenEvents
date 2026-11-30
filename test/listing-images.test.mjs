import assert from "node:assert/strict";
import { test } from "node:test";
import { fetchOriginalListingText } from "../lib/events/listing-text.ts";

test("Luma reads the published cover and deduplicates resized copies of attached images", async ({ mock }) => {
  const cover = "https://images.lumacdn.com/api-uploads/cover.jpg";
  const photo = "https://images.lumacdn.com/uploads/photo.png";
  const nextData = {
    props: { pageProps: { initialData: { data: {
      event: { cover_url: cover },
      description_mirror: { content: [
        { type: "image", attrs: { src: photo } },
        { type: "image", attrs: { src: "https://images.lumacdn.com/cdn-cgi/image/width=800/uploads/photo.png" } },
      ] },
    } } } },
  };
  mock.method(globalThis, "fetch", async () => new Response(`
    <script type="application/ld+json">{"@type":"Event","name":"Opening","description":"Welcome"}</script>
    <script id="__NEXT_DATA__">${JSON.stringify(nextData)}</script>
  `));

  assert.deepEqual(await fetchOriginalListingText({ source: "luma", url: "https://luma.com/opening" }), {
    title: "Opening", description: "Welcome", imageUrl: cover, images: [photo],
  });
});

test("Sola keeps its published image links and ignores images hosted elsewhere", async ({ mock }) => {
  const cover = "https://datastore.sola.day/cover";
  const photo = "https://datastore.sola.day/photo";
  const content = `![Flyer](${photo}) ![External](https://example.com/unrelated.png)`;
  mock.method(globalThis, "fetch", async () => Response.json({ title: "Workshop", content, image_url: cover }));

  assert.deepEqual(await fetchOriginalListingText({ source: "sola", url: "https://sola.day/event/detail/123abc" }), {
    title: "Workshop", description: content, imageUrl: cover, images: [photo],
  });
});
