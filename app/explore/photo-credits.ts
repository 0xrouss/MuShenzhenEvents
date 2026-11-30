const licenses = {
  "CC BY-SA 4.0": "https://creativecommons.org/licenses/by-sa/4.0/",
  CC0: "https://creativecommons.org/publicdomain/zero/1.0/",
} as const;

const commonsPhotos = {
  hero: {
    author: "Charlie fong",
    file: "The west panorama of Shenzhen2021.jpg",
    license: "CC BY-SA 4.0",
  },
  "oct-loft": {
    author: "Dinkun Chen",
    file: "OCT LOFT, SHENZHEN (3).jpg",
    license: "CC BY-SA 4.0",
  },
  "shenzhen-bay": {
    author: "Mx. Granger",
    file: "Shenzhen Bay Park - 2019-12-09 - 2.jpg",
    license: "CC0",
  },
  dongmending: {
    author: "YEUalichangpsia",
    file: "SZ 深圳 Shenzhen DMD 東門町美食街 Dong Men Ding Food Street stalls interior Feb 2017 IX1.jpg",
    license: "CC BY-SA 4.0",
  },
  nantou: {
    author: "Iswzo",
    file: "南头古城南门2022.jpg",
    license: "CC BY-SA 4.0",
  },
  huaqiangbei: {
    author: "Mx. Granger",
    file: "Huaqiangbei walking street.jpg",
    license: "CC0",
  },
  dameisha: {
    author: "Nkon21",
    file: "Dameisha Beach 230530 (1).jpg",
    license: "CC BY-SA 4.0",
  },
  dafen: {
    author: "Mx. Granger",
    file: "Artists at work in Dafen Oil Painting Village.jpg",
    license: "CC0",
  },
  shuiwei: {
    author: "KWUNGAM Haueng Chanem",
    file: "SZ 深圳 Shenzhen 福田 Futian 水圍村 Shuiwei Cun 夜經濟 市場 night market economy food stalls October 2023 R12S.jpg",
    license: "CC BY-SA 4.0",
  },
  "lianhua-hill": {
    author: "Pathfinbird",
    file: "Civic Centre and Futian CBD, Shenzhen - 20251227, views from Lianhuashan Park.jpg",
    license: "CC BY-SA 4.0",
  },
  dapeng: {
    author: "Dinkun Chen",
    file: "Dapeng Fortress, Shenzhen (41).jpg",
    license: "CC BY-SA 4.0",
  },
  "oh-bay": {
    author: "Iswzo",
    file: "Bay Glory 2022.jpg",
    license: "CC BY-SA 4.0",
  },
  wutong: {
    author: "Mx. Granger",
    file: "Panorama from the peak of Wutong Mountain.jpg",
    license: "CC0",
  },
} satisfies Record<string, { author: string; file: string; license: keyof typeof licenses }>;

export const photoCredits = Object.entries(commonsPhotos).map(([id, { author, file, license }]) => ({
  id,
  author,
  source: `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(file.replaceAll(" ", "_"))}`,
  license,
  licenseUrl: licenses[license],
}));
