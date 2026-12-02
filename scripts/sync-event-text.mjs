import { mkdir, readFile, rename, writeFile } from "node:fs/promises";
import { fetchOriginalListingText, withArchivedRegistration } from "../lib/events/listing-text.ts";
import { localizeListingText, splitDescription } from "../lib/events/localize-text.ts";
import { cacheEventImages } from "./cache-event-images.mjs";

const directory = new URL("../data/", import.meta.url);
const archiveFile = new URL("event-text.json", directory);
const base = process.argv[2] ?? "http://127.0.0.1:3000";
const response = await fetch(new URL("/api/events", base), { signal: AbortSignal.timeout(30_000) });
if (!response.ok) throw new Error(`Calendar returned HTTP ${response.status}`);

const feed = await response.json();
const completeFeed = ["luma", "sola"].every((source) => feed.sources[source]?.status === "ok");
const listings = [...new Map(feed.events.flatMap(({ listings }) => listings).map((listing) => [listing.url, listing])).values()];
const archive = await readFile(archiveFile, "utf8").then(JSON.parse).catch((error) => {
  if (error.code !== "ENOENT") throw error;
  return {};
});

let imported = 0;
let failed = 0;
let index = 0;
async function importListings() {
  while (index < listings.length) {
    const listing = listings[index++];
    try {
      const original = await fetchOriginalListingText(listing);
      archive[listing.url] = localizeListingText(original, archive[listing.url]);
      imported++;
    } catch (error) {
      failed++;
      console.error(listing.url, error.message);
    }
  }
}

async function saveData(filename, data) {
  const stagingFile = new URL(`${filename}.${process.pid}.tmp`, directory);
  await writeFile(stagingFile, `${data}\n`);
  await rename(stagingFile, new URL(filename, directory));
}

await Promise.all(Array.from({ length: 5 }, importListings));
const { thumbnails, images } = await cacheEventImages(archive, completeFeed ? feed.events : []);
await mkdir(directory, { recursive: true });
const sorted = Object.fromEntries(Object.entries(archive).sort(([left], [right]) => left.localeCompare(right)));
await saveData("event-text.json", JSON.stringify(sorted, null, 2));
if (completeFeed) {
  const events = feed.events.map((event) => `    ${JSON.stringify(withArchivedRegistration(event, archive))}`).join(",\n");
  await saveData("event-feed.json", [
    "{",
    `  "sources": ${JSON.stringify(feed.sources)},`,
    '  "events": [',
    events,
    "  ],",
    `  "images": ${JSON.stringify(images.paths, null, 2).replaceAll("\n", "\n  ")}`,
    "}",
  ].join("\n"));
  console.log(`Saved ${feed.events.length} calendar events and ${Object.keys(images.paths).length} of ${images.total} detail images.`);
} else {
  console.error("One or more sources were unavailable. Kept the previous calendar snapshot.");
}
console.log(`Read ${imported} of ${listings.length} listings. Saved ${Object.keys(archive).length} original texts.`);
console.log(`Prepared ${thumbnails.prepared} of ${thumbnails.total} unique cover thumbnails.`);

let incomplete = 0;
for (const { title, listings } of feed.events) {
  if (listings.every(({ url }) => archive[url] && !Object.values(splitDescription(archive[url].original.description)).some(Boolean))) continue;
  const missing = ["en", "zh"].filter((language) => !listings.some(({ url }) => archive[url]?.descriptions[language]?.trim()));
  if (missing.length) {
    incomplete++;
    console.error(`${title} is missing descriptions in ${missing.join(" and ")}`);
  }
}
if (!completeFeed || failed || thumbnails.prepared < thumbnails.total || Object.keys(images.paths).length < images.total || incomplete) process.exitCode = 1;
