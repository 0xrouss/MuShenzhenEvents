"use client";

import { useSearchParams } from "next/navigation";
import { exploreCategory } from "./categories";

export function useExploreCategory() {
  const categories = useSearchParams().getAll("category");
  return categories.length === 1 ? exploreCategory(categories[0]) : undefined;
}
