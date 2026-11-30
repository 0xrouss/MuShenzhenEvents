import { createHash } from "node:crypto";
import { access, mkdir, rename, writeFile } from "node:fs/promises";
import sharp from "sharp";
import { listingImageUrl } from "../lib/events/listing-text.ts";

const directory = new URL("../public/event-thumbnails/", import.meta.url);
const size = 160;

async function saveThumbnail(source) {
  const hash = createHash("sha256").update(`${size}:${source}`).digest("hex").slice(0, 32);
  const filename = `${hash}.webp`;
  const publicPath = `/event-thumbnails/${filename}`;
  const file = new URL(filename, directory);
  try {
    await access(file);
    return publicPath;
  } catch (error) {
    if (error.code !== "ENOENT") throw error;
  }

  const original = new URL(source);
  const asset = original.hostname === "images.lumacdn.com"
    ? `${original.origin}/cdn-cgi/image/format=webp,fit=cover,anim=false,width=${size},height=${size}${original.pathname}`
    : source;
  const image = await fetch(asset, { signal: AbortSignal.timeout(15_000), redirect: "error" });
  if (!image.ok) throw new Error(`Image CDN returned HTTP ${image.status}`);
  const input = Buffer.from(await image.arrayBuffer());
  const thumbnail = await sharp(input).rotate().resize(size, size, { fit: "cover" }).webp({ quality: 75 }).toBuffer();
  const stagingFile = new URL(`${hash}.${process.pid}.tmp`, directory);
  await writeFile(stagingFile, thumbnail);
  await rename(stagingFile, file);
  return publicPath;
}

export async function cacheEventThumbnails(archive) {
  await mkdir(directory, { recursive: true });
  const records = Object.values(archive);
  const sources = [...new Set(records.map((record) => listingImageUrl(record.original.imageUrl)).filter(Boolean))];
  const thumbnails = new Map();
  let index = 0;

  async function prepareThumbnails() {
    while (index < sources.length) {
      const source = sources[index++];
      try {
        thumbnails.set(source, await saveThumbnail(source));
      } catch (error) {
        console.error(`Could not prepare thumbnail for ${source}`, error.message);
      }
    }
  }

  await Promise.all(Array.from({ length: 4 }, prepareThumbnails));
  for (const record of records) {
    const thumbnail = thumbnails.get(listingImageUrl(record.original.imageUrl));
    if (thumbnail) record.thumbnailUrl = thumbnail;
  }

  return { prepared: thumbnails.size, total: sources.length };
}
