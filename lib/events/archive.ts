import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { cache } from "react";
import type { EventTextArchive } from "./localize-text";

export const readEventTextArchive = cache(async (): Promise<EventTextArchive> => {
  try {
    return JSON.parse(await readFile(join(process.cwd(), "data", "event-text.json"), "utf8"));
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code !== "ENOENT") console.error("Failed to read the event archive", error);
    return {};
  }
});
