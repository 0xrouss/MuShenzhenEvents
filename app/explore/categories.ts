export const categoryLabels = {
  outdoors: { en: "Parks & Outdoors", zh: "公园与户外" },
  culture: { en: "Art & History", zh: "艺术与历史" },
  food: { en: "Food & Drink", zh: "美食与饮品" },
  tech: { en: "Tech & Shopping", zh: "科技与购物" },
  coast: { en: "Coast & Day Trips", zh: "海滨与一日游" },
} as const;

export type Category = keyof typeof categoryLabels;
export const categories = Object.keys(categoryLabels) as Category[];
