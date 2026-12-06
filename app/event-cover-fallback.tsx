import Image from "next/image";
import brandIcon from "./icon.png";

export function EventCoverFallback({ className, eager = false }: { className: string; eager?: boolean }) {
  return (
    <div className={`${className} event-cover-fallback`}>
      <Image
        src={brandIcon}
        alt=""
        unoptimized
        loading={eager ? "eager" : "lazy"}
        fetchPriority={eager ? "high" : undefined}
      />
    </div>
  );
}
