# muMaxxing

A Next.js schedule for public muShenzhen listings. It reads both feeds on demand and caches each successful import for five minutes. No database or API keys are required. [Luma calendar](https://luma.com/the_mu) · [Sola group](https://sola.day/event/mushenzhen)

## Run locally

Use Node.js 22 or later.

```sh
npm ci
npm run dev
```

Open `http://localhost:3000` to browse today's and upcoming events in Shenzhen time. Select **Past events** to include earlier dates. **List** shows events in start-time order. **Calendar** offers **Day**, **Week**, and **Month**. Day and week show overlapping sessions side by side. The week scrolls horizontally on narrow screens. Select a date in the week or month to open its day view. Use **Jump to date** in any view. The language selector switches the schedule and event details between English and Simplified Chinese. Open an event title for its description, location, and original listings.

| JSON endpoint | Events |
| --- | --- |
| `GET /api/events` | Luma and Sola, with matching listings merged and sorted by start time |
| `GET /api/events/luma` | Luma only |
| `GET /api/events/sola` | Sola only |
| `GET /api/events/detail/:id` | One event, its language versions, and the original text and published images from each listing |

Each response includes `events`, `count`, `timeZone`, and a status and fetch timestamp for each requested source. If a source is unavailable and has no cached data, the API returns any available events and marks the failed source `unavailable`. It returns HTTP 502 if every requested source fails.

Every event has `titles` and `locations` objects with English and Chinese versions, an `imageUrl` for its published cover when available, and a `listings` array with the original links, times, and statuses. The schedule and detail page show the location in the selected language. A merged event uses the Luma entry for calendar placement. The schedule shows each listing’s hours when they differ. Source summaries count original listings.

## Refresh saved event details

`data/event-feed.json` holds the last complete calendar import. Detail pages for saved events use this snapshot and the English and Chinese descriptions in `data/event-text.json`. New events and the detail API can still fetch the original listings. The main schedule continues to read the live feeds.

The schedule and detail pages use the Luma registration status and Sola capacity and waitlist information saved by the last listing import. Sola listings can include `registrationClosed` when they reach capacity with registration unavailable through a waitlist. A previously published Sola event awaiting confirmation after a schedule change has status `pending` and is labeled “Pending confirmation” or “待确认”.

With the app running locally, run `npm run sync:text` to refresh the saved events, descriptions, and images. Pass the app’s origin after `--` if it is running on a different port. The import saves cover and gallery previews in `public/event-images` and schedule thumbnails in `public/event-thumbnails`. The detail page links to the original images. The importer keeps matching translations, retains previous records when a listing fails to load, and updates the calendar snapshot when both feeds are available. Rebuild to serve the updated snapshot in production.

Event records have source-prefixed IDs, titles, UTC start and end timestamps, and links to the original listings. Display dates in `Asia/Shanghai`. The end timestamp of an all-day event is exclusive. Location and image URLs are nullable when the feed omits them. Luma’s calendar feed omits cover images and sends some multi-day events as all-day ranges. [Luma calendar feed documentation](https://help.luma.com/p/ical-syncing#multi-day-events)

Luma’s broader The Mu calendar is filtered to listings starting during the November 29–December 18, 2026 program, listings titled with muShenzhen, and the organizer’s November 26 SOGOOD ride. The import also reads selected public Luma pages, including the Alpha Camp Pop-Up, when iCalendar omits them. The Sola import follows every page of the public muShenzhen group listing and checks selected public detail pages for cancellations and pending events missing from the group feed.
