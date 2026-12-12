import gcoord from "gcoord";
import { amapSearchUrl } from "../amap";
import type { EventCoordinates, LocalizedEvent } from "./types";

export type EventMap = { href: string; previewUrl: string | null };

// OCT-LOFT North C2 entrance. Amap POI B0FFFWUJKZ, converted to WGS84.
const mainHub = { latitude: 22.543800, longitude: 113.987220 };
const mainHubName = "华侨城创意文化园北区C2展厅";
const mainHubLocation = /华侨城创意文化园(?:北区)?\s*(?:oct\s*)?c2|\boct[- ]loft north(?: zone|ern district) c2 exhibition hall\b|\bmushenzhen (?:hub\b|A 大舞台|A\/B\/C 区)|^户外广场 Outdoor Plaza$|^(?:a\s*大舞台|b\s*小剧场|c\s*动手现场|d\s*软着陆)(?:\s*\/|$)/iu;

// Amap POIs B02F37UD4F (OCT-LOFT) and B0LAPU3UK2 (inside Jingu Park).
const octLoft = { latitude: 22.540251, longitude: 113.988511 };
const jinguPark = { latitude: 22.564386, longitude: 113.969390 };

export function readCoordinates(latitude: unknown, longitude: unknown): EventCoordinates | undefined {
  if (typeof latitude !== "number" || typeof longitude !== "number") return undefined;
  if (!Number.isFinite(latitude) || Math.abs(latitude) > 90) return undefined;
  if (!Number.isFinite(longitude) || Math.abs(longitude) > 180) return undefined;
  return { latitude, longitude };
}

function previewUrl({ latitude, longitude }: EventCoordinates, zoom: number, name?: string): string {
  const [lng, lat] = gcoord.transform([longitude, latitude], gcoord.WGS84, gcoord.GCJ02);
  const query = new URLSearchParams({ lng: lng.toFixed(6), lat: lat.toFixed(6), zoom: String(zoom), platform: "pc", src: "muShenzhen" });
  if (name) query.set("name", name);
  return `https://www.amap.com/ssr/embed/${name ? "place" : "view"}?${query}`;
}

export function eventMap(event: LocalizedEvent): EventMap | null {
  const location = event.location;
  if (!location || /^(?:(?:online|virtual)(?: event)?|tba|tbd|线上(?:活动)?|待定|待公布)$/iu.test(location)) return null;

  const address = event.mapLocation?.address;
  let keyword = address ?? event.locations.zh ?? event.locations.en ?? location;
  let coordinates = event.mapLocation?.coordinates;
  let areaZoom: number | null = null;

  if (!coordinates && mainHubLocation.test(address ?? location)) {
    coordinates = mainHub;
    keyword = mainHubName;
  } else if (!address && /^华侨城创意文化园(?:[,，]|$)/u.test(location)) {
    coordinates = octLoft;
    keyword = "华侨城创意文化园";
  } else if (location === "OCT-LOFT Creative Cultural Park, Shenzhen" || location === "muShenzhen · OCT-LOFT, Shenzhen") {
    coordinates = octLoft;
    keyword = "华侨城创意文化园";
    areaZoom = 15;
  } else if (!coordinates && location.includes("龙珠四路金谷创业园")) {
    coordinates = jinguPark;
    keyword = "金谷创业园";
    areaZoom = 16;
  } else if (location === "Hong Lok Club Farm / 惠州康乐会农场") {
    keyword = "惠州康乐会农场";
  } else if (location === "Shenzhen, Guangdong Province, China") {
    keyword = "深圳市";
    areaZoom = 10;
  } else if (location === "Nanshan, Shenzhen, Guangdong Province, China") {
    keyword = "深圳市南山区";
    areaZoom = 12;
  }

  const pin = coordinates && areaZoom === null ? coordinates : null;
  const href = event.mapLocation?.href ?? (pin
    ? `https://uri.amap.com/marker?${new URLSearchParams({
      position: `${pin.longitude},${pin.latitude}`, coordinate: "wgs84", name: keyword, src: "muShenzhen", callnative: "1",
    })}`
    : amapSearchUrl(keyword, /江门|jiangmen/iu.test(keyword) ? "江门" : /惠州|huizhou/iu.test(keyword) ? "惠州" : "深圳"));

  return { href, previewUrl: coordinates ? previewUrl(coordinates, areaZoom ?? 17, pin ? keyword : undefined) : null };
}
