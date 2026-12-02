import { LoaderCircle } from "lucide-react";
import { messages } from "../lib/language";

export function RouteLoading({ events = false }: { events?: boolean }) {
  return (
    <div className="schedule-message schedule-load" role="status">
      <LoaderCircle aria-hidden="true" className="spinner" size={22} />
      <p>
        <span className="loading-en" lang="en">{events ? messages.en.loading : "Loading…"}</span>
        <span className="loading-zh" lang="zh-CN">{events ? messages.zh.loading : "加载中…"}</span>
      </p>
    </div>
  );
}
