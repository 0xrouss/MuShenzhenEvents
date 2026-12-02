import { createHash } from "node:crypto";
import { access, mkdir, rename, writeFile } from "node:fs/promises";
import sharp from "sharp";
import { listingImages, listingImageUrl } from "../lib/events/listing-text.ts";

const thumbnailVariant = { folder: "event-thumbnails", size: 160, fit: "cover", quality: 75 };
const detailVariant = { folder: "event-images", size: 640, fit: "inside", quality: 78 };

async function saveImage(source, { folder, size, fit, quality }, directory) {
  const hash = createHash("sha256").update(`${size}:${source}`).digest("hex").slice(0, 32);
  const filename = `${hash}.webp`;
  const publicPath = `/${folder}/${filename}`;
  const file = new URL(filename, directory);
  try {
    await access(file);
    return publicPath;
  } catch (error) {
    if (error.code !== "ENOENT") throw error;
  }

  const original = new URL(source);
  const cdnFit = fit === "cover" ? "cover" : "scale-down";
  const asset = original.hostname === "images.lumacdn.com"
    ? `${original.origin}/cdn-cgi/image/format=webp,fit=${cdnFit},anim=false,width=${size},height=${size}${original.pathname}`
    : source;
  const image = await fetch(asset, { signal: AbortSignal.timeout(15_000), redirect: "error" });
  if (!image.ok) throw new Error(`Image CDN returned HTTP ${image.status}`);
  const input = Buffer.from(await image.arrayBuffer());
  const preview = await sharp(input).rotate().resize(size, size, { fit, withoutEnlargement: fit === "inside" }).webp({ quality }).toBuffer();
  const stagingFile = new URL(`${hash}.${process.pid}.tmp`, directory);
  await writeFile(stagingFile, preview);
  await rename(stagingFile, file);
  return publicPath;
}

async function cacheImages(sources, variant) {
  const directory = new URL(`../public/${variant.folder}/`, import.meta.url);
  await mkdir(directory, { recursive: true });
  const paths = new Map();
  let index = 0;

  async function prepareImages() {
    while (index < sources.length) {
      const source = sources[index++];
      try {
        paths.set(source, await saveImage(source, variant, directory));
      } catch (error) {
        console.error(`Could not prepare ${variant.folder}/ image for ${source}`, error.message);
      }
    }
  }

  await Promise.all(Array.from({ length: 4 }, prepareImages));
  return paths;
}

export async function cacheEventImages(archive, events) {
  const records = Object.values(archive);
  const thumbnailSources = listingImages(records.map(({ original }) => original.imageUrl));
  const detailSources = listingImages(events.flatMap((event) => [
    event.imageUrl,
    ...event.listings.flatMap(({ url }) => {
      const original = archive[url]?.original;
      return original ? [original.imageUrl, ...(original.images ?? [])] : [];
    }),
  ]));
  const [thumbnails, images] = await Promise.all([
    cacheImages(thumbnailSources, thumbnailVariant),
    cacheImages(detailSources, detailVariant),
  ]);
  for (const record of records) {
    const thumbnail = thumbnails.get(listingImageUrl(record.original.imageUrl));
    if (thumbnail) record.thumbnailUrl = thumbnail;
  }

  return {
    thumbnails: { prepared: thumbnails.size, total: thumbnailSources.length },
    images: { paths: Object.fromEntries([...images].sort(([left], [right]) => left.localeCompare(right))), total: detailSources.length },
  };
}
