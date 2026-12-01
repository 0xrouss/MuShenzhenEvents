export const categoryLabels = {
  outdoors: { en: "Parks & Outdoors", zh: "公园与户外" },
  culture: { en: "Landmarks", zh: "城市地标" },
  food: { en: "Food & Drink", zh: "美食与饮品" },
  tech: { en: "Tech & Shopping", zh: "科技与购物" },
  coast: { en: "Coast & Day Trips", zh: "海滨与一日游" },
  spas: { en: "Spas", zh: "水疗与汤泉" },
} as const;

export type Category = keyof typeof categoryLabels;
export const categories = Object.keys(categoryLabels) as Category[];

export function exploreCategory(value: string | string[] | undefined): Category | undefined {
  return categories.find((category) => category === value);
}

export function withExploreCategory(path: string, category?: Category): string {
  if (!category) return path;
  return `${path}${path.includes("?") ? "&" : "?"}category=${category}`;
}
