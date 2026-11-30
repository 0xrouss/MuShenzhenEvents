import { mkdir, readFile, rename, writeFile } from "node:fs/promises";
import { fetchOriginalListingText } from "../lib/events/listing-text.ts";
import { localizeListingText } from "../lib/events/localize-text.ts";
import { cacheEventThumbnails } from "./cache-event-thumbnails.mjs";

const directory = new URL("../data/", import.meta.url);
const destination = new URL("event-text.json", directory);
const stagingFile = new URL(`event-text.${process.pid}.tmp`, directory);
const base = process.argv[2] ?? "http://127.0.0.1:3000";
const response = await fetch(new URL("/api/events", base), { signal: AbortSignal.timeout(30_000) });
if (!response.ok) throw new Error(`Calendar returned HTTP ${response.status}`);

const feed = await response.json();
const listings = [...new Map(feed.events.flatMap(({ listings }) => listings).map((listing) => [listing.url, listing])).values()];
const archive = await readFile(destination, "utf8").then(JSON.parse).catch((error) => {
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
      const previous = archive[listing.url];
      const record = localizeListingText(original);
      if (previous && previous.original.description === original.description
        && (original.description?.trim() || previous.original.title === original.title)) {
        record.descriptions = previous.descriptions;
        record.translated = previous.translated;
      }
      archive[listing.url] = record;
      imported++;
    } catch (error) {
      failed++;
      console.error(listing.url, error.message);
    }
  }
}

await Promise.all(Array.from({ length: 5 }, importListings));
const { prepared, total } = await cacheEventThumbnails(archive);
await mkdir(directory, { recursive: true });
const sorted = Object.fromEntries(Object.entries(archive).sort(([left], [right]) => left.localeCompare(right)));
await writeFile(stagingFile, `${JSON.stringify(sorted, null, 2)}\n`);
await rename(stagingFile, destination);
console.log(`Read ${imported} of ${listings.length} listings. Saved ${Object.keys(archive).length} original texts.`);
console.log(`Prepared ${prepared} of ${total} unique cover thumbnails.`);

let incomplete = 0;
for (const { title, listings } of feed.events) {
  if (listings.every(({ url }) => archive[url] && !archive[url].original.description?.trim())) continue;
  const missing = ["en", "zh"].filter((language) => !listings.some(({ url }) => archive[url]?.descriptions[language]?.trim()));
  if (missing.length) {
    incomplete++;
    console.error(`${title} is missing descriptions in ${missing.join(" and ")}`);
  }
}
if (failed || prepared < total || incomplete) process.exitCode = 1;
