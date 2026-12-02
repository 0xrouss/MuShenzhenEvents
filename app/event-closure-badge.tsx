import { LockKeyhole } from "lucide-react";

export function EventClosureBadge({ label, compact = false }: { label: string; compact?: boolean }) {
  return (
    <span className="event-closure-badge" data-compact={compact || undefined} aria-hidden={compact || undefined}>
      {compact && <LockKeyhole className="event-closure-icon" size={11} />}
      <span className="event-closure-label">{label}</span>
    </span>
  );
}
