import { ViewTransition, type ReactNode } from "react";

export function RouteTransition({ children }: { children: ReactNode }) {
  return <ViewTransition default="none" enter="page-fade" exit="page-fade">{children}</ViewTransition>;
}
