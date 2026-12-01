const licenses = {
  "CC BY-SA 4.0": "https://creativecommons.org/licenses/by-sa/4.0/",
  "CC BY-SA 2.0": "https://creativecommons.org/licenses/by-sa/2.0/",
  "CC BY 4.0": "https://creativecommons.org/licenses/by/4.0/",
  CC0: "https://creativecommons.org/publicdomain/zero/1.0/",
} as const;

export type PhotoCredit = {
  author: string;
  source: string;
  subject?: { en: string; zh: string };
  license?: { name: string; url: string };
};

type CommonsPhoto = {
  author: string;
  file: string;
  license: keyof typeof licenses;
  subject?: PhotoCredit["subject"];
};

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
    subject: { en: "OCT-LOFT", zh: "华侨城创意文化园" },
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
    subject: { en: "Bay Glory Ferris Wheel", zh: "湾区之光摩天轮" },
  },
  wutong: {
    author: "Mx. Granger",
    file: "Panorama from the peak of Wutong Mountain.jpg",
    license: "CC0",
    subject: { en: "View from the Wutong Mountain summit", zh: "梧桐山山顶俯瞰" },
  },
  "oct-harbour": {
    author: "Dinkun Chen",
    file: "OCT HARBOUR, SHENZHEN (11).jpg",
    license: "CC BY-SA 4.0",
    subject: { en: "OCT Harbour", zh: "欢乐海岸" },
  },
  "shenzhen-talent-park": {
    author: "Sparktour",
    file: "Night View of Office Buildings in Shenzhen Bay.jpg",
    license: "CC BY-SA 4.0",
    subject: { en: "Shenzhen Talent Park", zh: "深圳人才公园" },
  },
  "baoan-uniwalk": {
    author: "SYSHLWO MSRPSL SUNGA",
    file: "SZ 深圳 Shenzhen 寶安 BaoAn 創業一路 Chuangye 1st Road 寶安壹方城購物中心 UniWalk outdoor silver dragon sculpture May 2023 Px3 06.jpg",
    license: "CC BY-SA 4.0",
    subject: { en: "Bao’an Uniwalk", zh: "宝安壹方城" },
  },
  "seg-electronics-market": {
    author: "Bobbie Johnson from San Francisco, USA",
    file: "Inside SEG Plaza (Bobbie Johnson) - Flickr.jpg",
    license: "CC BY-SA 2.0",
  },
  "shenzhen-bay-mixc": {
    author: "Lhzss8",
    file: "深圳灣萬象城C區.jpg",
    license: "CC BY-SA 4.0",
    subject: { en: "Shenzhen Bay MixC", zh: "深圳湾万象城" },
  },
  "xiaomi-headquarters": {
    author: "Lhzss8",
    file: "小米深圳总部.jpg",
    license: "CC BY-SA 4.0",
    subject: { en: "Xiaomi International Headquarters", zh: "小米国际总部" },
  },
  "upperhills": {
    author: "URAIRSIDE PASTEE Harma Laum",
    file: "SZ 深圳 Shenzhen 福田 Futian 彩田路 Caitian Road 深業上城 UpperHills Shopping mall October 2023 R12S 01.jpg",
    license: "CC BY-SA 4.0",
    subject: { en: "UpperHills", zh: "深业上城" },
  },
  "huawei-mixc-world": {
    author: "X-SHLIED",
    file: "华为全球旗舰店（深圳）.jpg",
    license: "CC BY-SA 4.0",
  },
  "huaqiang-electronics-world": {
    author: "Mx. Granger",
    file: "华强电子世界 1.jpg",
    license: "CC0",
    subject: { en: "Huaqiang Electronics World", zh: "华强电子世界" },
  },
  "shenzhen-bay-culture-plaza": {
    author: "liunanno",
    file: "Shenzhen Bay Cultural Square.jpg",
    license: "CC BY-SA 4.0",
    subject: { en: "Shenzhen Bay Culture Plaza", zh: "深圳湾文化广场" },
  },
  "bambu-lab": {
    author: "TWS LUOK Mingaowpuo",
    file: "SZ 深圳 Shenzhen 南山區 Nanshan 深圳灣 Shenzhen Bay MixC mall Zone A shop Bambu Lab 3D Printers 2026 N13P 01.jpg",
    license: "CC0",
  },
  "shenzhen-bay-mixc-d": {
    author: "TWS LUOK Mingaowpuo",
    file: "SZ 深圳 Shenzhen 南山區 Nanshan 深圳灣 Shenzhen Bay MixC mall Zone D C May 2026 N13P 113.jpg",
    license: "CC0",
    subject: { en: "Shenzhen Bay MixC, Zone D", zh: "深圳湾万象城 D 区" },
  },
  "design-commune": {
    author: "PDD Ping Done OK",
    file: "SZ 深圳 Shenzhen 南山區 Nanshan Cloud City n Vanke Lane n Design Commune n mall buildings name sign July 2025 R12S 01.jpg",
    license: "CC0",
    subject: { en: "Vanke Design Commune", zh: "万科云城设计公社" },
  },
  "shenzhen-light-show": {
    author: "Max Bates",
    file: "Shenzhen light show from Liuhuashan Park (54771106203).jpg",
    license: "CC BY-SA 4.0",
  },
  "ping-an-free-sky": {
    author: "Mx. Granger",
    file: "云际观光层 2019 - 11.jpg",
    license: "CC0",
    subject: { en: "Sunset from Ping An Free Sky", zh: "从平安金融中心观光层看日落" },
  },
  "guangming-museum": {
    author: "GuoaMeni KammueDu",
    file: "SZ 深圳 Shenzhen 光明區 Guangming 深圳科學技術館 Shenzhen Science & Technology Museum name sign n gray facade May 2025 R12S.jpg",
    license: "CC0",
  },
  "oh-bay-mall": {
    author: "QINGFATTIEAM 2002",
    file: "SZ 深圳 Shenzhen 寶安區 Bao'An 歡樂港灣商場 OH Bay Baoan Shopping Mall void n escalators July 2023 Px3 05.jpg",
    license: "CC BY-SA 4.0",
    subject: { en: "OH Bay shopping mall", zh: "欢乐港湾商场" },
  },
  "gangxia-north": {
    author: "Qwer132477",
    file: "Gangxia North Station ceilings 2024 01 part1.jpg",
    license: "CC BY 4.0",
  },
  "galaxy-world": {
    author: "KamUTsingRM 3320",
    file: "SZ 深圳 Shenzhen 龍崗 Longgang CoCo Park High地廣場 outdoor square October 2023 R12S 07.jpg",
    license: "CC0",
    subject: { en: "Galaxy World COCO Park", zh: "星河 WORLD · COCO Park" },
  },
  "one-avenue": {
    author: "Dinkun Chen",
    file: "FUHUA FIRST ROAD, SHENZHEN (8).jpg",
    license: "CC BY-SA 4.0",
    subject: { en: "One Avenue", zh: "卓悦中心" },
  },
  "hanjing-finance-center": {
    author: "Charlie fong",
    file: "Hanking Center (4to3).jpg",
    license: "CC BY-SA 4.0",
    subject: { en: "Hanjing Finance Center", zh: "汉京金融中心" },
  },
  "sea-world": {
    author: "Dinkun Chen",
    file: "SEA WORLD, SHENZHEN (13).jpg",
    license: "CC BY-SA 4.0",
    subject: { en: "Sea World, Shekou", zh: "蛇口海上世界" },
  },
  "garden-expo-park": {
    author: "Huangdan2060",
    file: "Huicui Lake of Shenzhen International Garden and Flower Expo Park2.jpg",
    license: "CC0",
    subject: { en: "Shenzhen Garden Expo Park", zh: "深圳园博园" },
  },
  "xiangmi-park": {
    author: "Mx. Granger",
    file: "香蜜公园 1.jpg",
    license: "CC0",
  },
  "shenzhen-exchange-center": {
    author: "Lhzss8",
    file: "深圳国际交流中心.jpg",
    license: "CC BY-SA 4.0",
    subject: { en: "Shenzhen International Exchange Center", zh: "深圳国际交流中心" },
  },
  "fairy-lake": {
    author: "Dinkun Chen",
    file: "FAIRYLAKE BOTANICAL GARDEN (4).jpg",
    license: "CC BY-SA 4.0",
  },
} satisfies Record<string, CommonsPhoto>;

const venuePhotos = {
  "jd-electronics-city-huaqiangbei": {
    author: "深圳之窗",
    source: "https://digi.shenchuang.com/digi/20240320/1648884.shtml",
  },
  "jd-mall-nanshan": {
    author: "EyeShenzhen",
    source: "https://www.eyeshenzhen.com/content/2025-05/29/content_31584200.htm",
  },
  "troublemaker-shenzhen": {
    author: "TroubleMaker Shenzhen",
    source: "https://troublemakershenzhen.com/troublemakers-9th-anniversary-in-numbers/",
  },
  "powerhouse-shenzhen": {
    author: "Powerhouse",
    source: "https://powerhouse.engineering/residency",
  },
  "seeed-studio": {
    author: "Dessap Loic / Seeed Studio",
    source: "https://www.seeedstudio.com/blog/2025/12/08/%F0%9F%87%A8%F0%9F%87%B3-from-cameroon-to-the-worlds-hardware-capital-my-journey-as-an-innovation-ambassador-at-maker-faire-shenzhen-2025/",
  },
  "robotuo-sz-robox": {
    author: "Robotuo",
    source: "https://www.robotuo.com/",
  },
  "blend-cafe-yannan": {
    author: "OpenRice",
    source: "https://www.openrice.com.cn/zh/shenzhen/r-blend%E5%92%96%E5%95%A1%E9%83%A8%E8%90%BD-%E8%8F%AF%E5%BC%B7%E5%8C%97-%E8%A5%BF%E5%BC%8F-r5689659",
  },
  "blend-cafe-chegongmiao": {
    author: "Coffee Map",
    source: "https://coffeemap.city/shop/blend-coffee-tribe-che-gong-miao",
  },
  "blend-cafe-nanshan": {
    author: "Amap",
    source: "https://www.amap.com/place/B0G1RS1KDC",
  },
  "sanchi-coffee": {
    author: "Shenzhen Maxxing",
    source: "https://shenzhenmaxxing.com/guide/cafes/sanchi-coffee/",
  },
  "gangwan-yihao-spa": {
    author: "金炜婷 / Dianping",
    source: "https://www.dianping.com/shop/k1QCXDe1ry0wCXOQ/photos",
  },
  "shuiguo-plus-shenzhen": {
    author: "Qunar",
    source: "https://sight.qunar.com/701281",
  },
  "tangqi-tenz-futian": {
    author: "深圳貓",
    source: "https://shenzhencat.org/activities/%E6%B7%B1%E5%9C%B3%E6%B9%AF%E5%B4%8E%E6%B9%AF%E6%B3%89/",
  },
} satisfies Record<string, PhotoCredit>;

export type ExplorePhotoId = Exclude<keyof typeof commonsPhotos | keyof typeof venuePhotos, "hero">;

export const photoCredits: Record<string, PhotoCredit> = {
  ...Object.fromEntries<PhotoCredit>(
    Object.entries<CommonsPhoto>(commonsPhotos).map(([id, { author, file, license, subject }]) => [
      id,
      {
        author,
        source: `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(file.replaceAll(" ", "_"))}`,
        license: { name: license, url: licenses[license] },
        subject,
      },
    ]),
  ),
  ...venuePhotos,
};
