import type { CalendarEvent, SourceEvent } from "./types";

export const SOLA_CALENDAR_URL = "https://sola.day/event/mushenzhen";
const SOLA_EVENTS_URL = "https://api.sola.day/api/v1/events";
const GROUP_NAME = "mushenzhen";
const publicVisibilities = new Set(["normal", "open_registration"]);
const testListingIds = new Set(["3n37ijqhrbsmc", "3n3ch32e2d37z"]);
// Previously published listings can disappear from the group while cancelled or awaiting approval.
const omittedEventIds = [
  "3n32efba4iefj", // Personal Agent talk
  "3n3rmoiwd6pln", // Dec 6 home dinner
  "3n3oekmttquzc", // Dec 7 PaXini visit
  "3n34irc735qk6", // Dec 8 3D printing and test fitting workshop
  "3n3o6uoj2evzc", // Dec 8 Founders Breakfast coffee mixer
  "3n3njaullxrbn", // Dec 9 Wake-Up Session
  "3n32ef7ln3ifj", // Superseded Education & Sustainability Day listing
  "3n3liuvpzyxw7", // Dec 11 Garage Design Sprint
  "3n3hharnbaotc", // Dec 13 Hong Lok Club Farm trip
  "3n3o7ketkjbzc", // Superseded Dec 13 Founders Breakfast coffee mixer listing
  "3n3tj3tcfktk3", // Dec 17 Tea and Qing
];
// Meeting points and directions from the listings. Use TBA only while the venue is empty.
const printerStation = {
  place: "Open Space · 3D Printer Station / 开放区 · 3D 打印站",
  location: "3D Printer Station, Open Space, C2 Exhibition Hall, OCT-LOFT North / 华侨城创意文化园北区 C2 展厅开放区 · 3D 打印站",
};
const publishedVenueById = new Map<string, { location: string; place?: string; address?: string; href?: string }>([
  ["3n3eevo3xgj7z", { location: "muShenzhen Garage / muShenzhen 创客车库" }],
  ["3n3bnq6otvqyt", { location: "OCT-LOFT Creative Cultural Park, Shenzhen" }],
  ["3n3srgqnl4bln", { place: "Mu Entrance", location: "Entrance, C2 Exhibition Hall, OCT-LOFT North / 华侨城创意文化园北区 C2 展厅入口" }],
  ["3n3v5r4yoi6px", { location: "7-Eleven near SEG Plaza, Huaqiangbei / 华强北赛格广场附近的 7-Eleven" }],
  ["3n3rmoiwd6pln", { location: "Huangmugang Metro Station, Futian (meeting point) / 福田区黄木岗地铁站（集合）" }],
  ["3n3umj3i4hspx", { place: "Tenz Spa", location: "Tenz Spa, Futian / 福田区 · Tenz Spa", href: "https://surl.amap.com/dwaB4yuW5JO" }],
  ["3n3c45x4gcwyt", {
    location: "会畅科技研发中心 / Huichang Technology R&D Center",
    address: "广东省深圳市龙岗区吉华街道布澜路甘李工业园甘李六路5号明日大厦",
  }],
  ["3n3c45xrvj7yt", { location: "深圳合成生物研究重大科技基础设施" }],
  ["3n3oekn4fhjzc", { location: "PaXini / 帕西尼" }],
  ["3n3llojffduw7", { location: "Formlabs 展厅 / Formlabs Showroom" }],
  ["3n3lrodcungw7", { location: "江门·华秋电子" }],
  ["3n3c45yf3mjyt", { location: "C2 Exhibition Hall, OCT-LOFT North (meeting point) / 华侨城创意文化园北区 C2 展厅（集合）" }],
  ["3n3hharnbaotc", { location: "Hong Lok Club Farm / 惠州康乐会农场" }],
  ["3n3tindcgcnk3", {
    place: "C 动手现场 / Workshop Room",
    location: "Outdoor Plaza at muShenzhen Hub, under the banyan tree / muShenzhen 主会场 · 户外广场榕树下",
  }],
  ["3n467n3ngtdz3", {
    location: "West Plaza, Level G, Link CentralWalk, Futian (meeting point) / 福田领展中心城 G 层西广场（集合）",
    href: "https://www.amap.com/place/B0M6LP4RUZ",
  }],
  ["3n3pe2xwrkxzc", {
    place: "Shenzhen Qianhai Taikang Hospital",
    location: "Shenzhen Qianhai Taikang Hospital / 深圳前海泰康医院",
    address: "深圳前海泰康医院",
  }],
  ["3n4a5nr2wzrz3", {
    location: "AQILA Hot Spring & Spa (ground-floor lobby) / 阿奇拉汤泉一楼大堂",
    address: "阿奇拉汤泉",
  }],
  ["3n4bnnagj4ez3", printerStation],
  ["3n4lqkc3swf5d", printerStation],
  ["3n4c7o57p46z3", {
    place: "香港科技大学产学研大楼 314-E",
    location: "Room 314-E, HKUST Shenzhen IER Building, 9 Yuexing 1st Road, Nanshan / 深圳市南山区粤兴一道 9 号香港科技大学产学研大楼 314-E 室",
    href: "https://www.amap.com/place/B02F37WPFK",
  }],
  ["3n4cbtzvoatz3", {
    location: "Huangmugang Metro Station, Futian (meet at 18:15) / 福田区黄木岗地铁站（18:15 集合）",
    address: "黄木岗地铁站",
  }],
  ["3n3tj3tcfktk3", {
    place: "户外广场 Outdoor Plaza",
    location: "Outdoor Plaza at muShenzhen Hub, under the banyan tree / muShenzhen 主会场 · 户外广场榕树下",
  }],
  ["3n3r42v2q7wln", {
    place: "价值工厂 / Value Factory",
    location: "Shekou Value Factory, 8 Haiwan Road, Nanshan, Shenzhen / 深圳市南山区海湾路 8 号蛇口价值工厂",
    address: "深圳市南山区海湾路8号蛇口价值工厂",
    href: "https://ditu.amap.com/place/B0FFFQ2S6Z",
  }],
  ["3n4ompkizpuoi", {
    place: "Meeting Point : (Sharp 9:45AM)📍Marisfrolg Pavilion, West Gate(西门)",
    location: "Marisfrolg Mansion, West Gate, Longhua (meet by 09:30) / 深圳市龙华区玛丝菲尔大厦西门（09:30 前集合）",
    address: "玛丝菲尔大厦(西门)",
    href: "https://surl.amap.com/1pfJOQihfaV",
  }],
  ["3n4mqcgp7ot5d", {
    place: "West Plaza, Link CentralWalk (PLAY X)",
    location: "PLAY X, West Plaza, Level G, Link CentralWalk, 3 Fuhua 1st Road, Futian / 福田区福华一路 3 号领展中心城 G 层西广场 PLAY X",
    address: "深圳市福田区福华一路3号领展中心城G层西广场",
    href: "https://www.amap.com/place/B0M6LP4RUZ",
  }],
  ["3n4ehkoxet5z3", { location: "TBA" }], // Intelligence Week roadshow
  ["3n3oeknhgbbzc", {
    place: "前城中心（宝安大仟里）",
    location: "PaXini at Qiancheng Center (Bao’an Daqianli), then OneRobotics, Bao’an, Shenzhen / 深圳市宝安区前城中心（宝安大仟里）帕西尼展厅，随后前往卧安机器人",
    address: "广东省深圳市宝安区新湖路与海城路交汇处前城中心(宝安大仟里)",
  }],
  ["3n4m6kzcuth5d", { location: "华侨城创意文化园北区C2展厅" }], // Closing ceremony poster and Day 20 program
]);

type SolaEvent = {
  id: string;
  group: { name: string };
  title: string;
  start_time: string;
  end_time: string;
  visibility: string;
  status: string;
  venue: { name: string } | null;
  place: { name: string; address: string | null } | null;
  image_url: string | null;
  external_url?: string | null;
};

type SolaPage = {
  data: SolaEvent[];
  meta: { page: number; next_page: number | null; total?: number };
};

function amapShareUrl(value: string | undefined) {
  return value?.match(/^(?:Amap[:：]\s*)?(https:\/\/surl\.amap\.com\/[a-z\d]+)$/i)?.[1];
}

function readSolaEvent(event: SolaEvent): SourceEvent | null {
  if (event.group?.name !== GROUP_NAME || !publicVisibilities.has(event.visibility) || testListingIds.has(event.id)) return null;
  if (!event.id || !event.title?.trim() || !event.start_time || !event.end_time) {
    throw new Error("Sola returned an incomplete muShenzhen event");
  }

  const placeName = event.place?.name?.trim();
  const placeAddress = event.place?.address?.trim();
  const nameLink = amapShareUrl(placeName);
  const addressLink = amapShareUrl(placeAddress);
  const address = /^https?:\/\//i.test(placeAddress ?? "") || addressLink ? undefined : placeAddress;
  const venue = event.venue?.name?.trim();
  const place = (nameLink ? undefined : placeName) || address;
  const location = [...new Set([venue, place].filter(Boolean))].join(" · ");
  const published = publishedVenueById.get(event.id);
  const preferredVenue = published && (!location || location === published.place) ? published : undefined;
  const mapAddress = preferredVenue ? preferredVenue.address : address;
  const href = preferredVenue?.href ?? nameLink ?? addressLink;
  let status: CalendarEvent["status"] = "scheduled";
  if (event.status === "pending") status = "pending";
  if (event.status === "closed") status = "closed";
  if (event.status === "cancelled" || event.status === "cancelling") status = "cancelled";

  return {
    id: `sola:${event.id}`,
    source: "sola",
    title: event.title.trim(),
    startAt: new Date(event.start_time).toISOString(),
    endAt: new Date(event.end_time).toISOString(),
    allDay: false,
    status,
    location: preferredVenue?.location ?? (location || null),
    ...((mapAddress || href) && { mapLocation: { ...(mapAddress && { address: mapAddress }), ...(href && { href }) } }),
    imageUrl: event.image_url?.startsWith("https://") ? event.image_url : null,
    url: `https://sola.day/event/detail/${encodeURIComponent(event.id)}`,
    externalUrl: event.external_url,
  };
}

async function fetchGroupPages(rows: Map<string, SolaEvent>, limit: number, signal: AbortSignal) {
  let total: number | undefined;
  for (let page: number | null = 1; page !== null;) {
    const query = new URLSearchParams({ group_id: GROUP_NAME, page: String(page), limit: String(limit) });
    const response = await fetch(`${SOLA_EVENTS_URL}?${query}`, {
      headers: { Accept: "application/json" },
      cache: "no-store",
      signal,
    });

    if (!response.ok) {
      throw new Error(`Sola events page ${page} returned HTTP ${response.status}`);
    }

    const payload = (await response.json()) as SolaPage;
    if (!Array.isArray(payload?.data) || payload.meta?.page !== page) {
      throw new Error(`Sola returned an invalid events page ${page}`);
    }
    const nextPage: number | null = payload.meta.next_page;
    if (nextPage !== null && nextPage !== page + 1) {
      throw new Error(`Sola returned invalid pagination for events page ${page}`);
    }

    total = payload.meta.total;
    for (const event of payload.data) rows.set(event.id, event);
    page = nextPage;
  }
  return total;
}

export async function fetchSolaEvents(): Promise<SourceEvent[]> {
  const signal = AbortSignal.timeout(15_000);
  const rows = new Map<string, SolaEvent>();
  // Sessions with the same start time can trade places across page boundaries.
  // Compare all IDs before filtering and retry with different boundaries if any were skipped.
  const pageSize = 200;
  const total = await fetchGroupPages(rows, pageSize, signal);
  if (total !== undefined && rows.size < total) {
    const expected = await fetchGroupPages(rows, Math.min(total, pageSize - 1), signal);
    if (rows.size < (expected ?? total)) throw new Error("Sola returned an incomplete group calendar");
  }
  const events: SourceEvent[] = [];
  for (const event of rows.values()) {
    const listing = readSolaEvent(event);
    if (listing) events.push(listing);
  }

  const missing = omittedEventIds.filter((id) => !events.some((event) => event.id === `sola:${id}`));
  const details = await Promise.all(missing.map(async (id) => {
    try {
      const response = await fetch(`${SOLA_EVENTS_URL}/${id}?include_participants=false`, {
        headers: { Accept: "application/json" },
        cache: "no-store",
        signal,
      });
      if (!response.ok) throw new Error(`Sola event returned HTTP ${response.status}`);
      const event = (await response.json()) as SolaEvent;
      if (event.id === id) {
        const listing = readSolaEvent(event);
        if (listing?.status === "cancelled" || listing?.status === "pending") return listing;
      }
    } catch (error) {
      console.error(`Failed to confirm the Sola listing status for ${id}`, error);
    }
    return null;
  }));
  events.push(...details.filter((event) => event !== null));

  return events;
}
