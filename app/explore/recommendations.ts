import type { Language } from "../../lib/events/types";
import type { Category } from "./categories";

type LocalizedText = Record<Language, string>;

export const guideText = {
  en: {
    title: "Explore Shenzhen",
    intro: "Between muShenzhen events, browse electronics markets, walk the waterfront, or head east for a day by the sea.",
    thingsToDo: "Things to do",
    filter: "Filter by category",
    all: "All places",
    placeCount: (count: number) => `${count} ${count === 1 ? "place" : "places"}`,
    map: "Amap",
    mapFor: (place: string) => `Amap for ${place}`,
    visitorInfo: "Visitor info",
    visitorInfoFor: (place: string) => `Visitor info for ${place}`,
    photoCredits: "Photo credits",
    editedPhotos: "Photos were resized and cropped.",
    skyline: "Shenzhen skyline",
  },
  zh: {
    title: "探索深圳",
    intro: "趁 muShenzhen 活动间隙，逛逛电子市场，沿深圳湾散步，或去城东的海边玩一天。",
    thingsToDo: "深圳去哪儿",
    filter: "按类别筛选",
    all: "全部地点",
    placeCount: (count: number) => `${count} 个地点`,
    map: "高德地图",
    mapFor: (place: string) => `在高德地图查看${place}`,
    visitorInfo: "游览信息",
    visitorInfoFor: (place: string) => `${place}的游览信息`,
    photoCredits: "图片来源",
    editedPhotos: "图片已调整尺寸并裁剪。",
    skyline: "深圳城市天际线",
  },
};

export type Recommendation = {
  id: string;
  category: Category;
  name: LocalizedText;
  district: LocalizedText;
  duration: LocalizedText;
  description: LocalizedText;
  coordinates: [latitude: number, longitude: number];
  mapQuery?: string;
  source: string;
};

// Amap points of interest converted from GCJ-02 to WGS84.
export const recommendations: readonly Recommendation[] = [
  {
    id: "oct-loft",
    category: "culture",
    name: { en: "OCT-LOFT", zh: "华侨城创意文化园" },
    district: { en: "Nanshan", zh: "南山区" },
    coordinates: [22.540251, 113.988511], // Amap B02F37UD4F
    duration: { en: "45–90 min", zh: "45–90 分钟" },
    description: {
      en: "Duck into galleries in converted factories and stop for coffee on Enping Street. The muShenzhen hub is in the north section of the park.",
      zh: "逛逛旧厂房里的画廊，再到恩平街喝杯咖啡。muShenzhen 主会场就在园区北区。",
    },
    source: "https://drc.sz.gov.cn/ywb/szfj/pcsj/content/post_9952344.html",
  },
  {
    id: "shenzhen-bay",
    category: "outdoors",
    name: { en: "Shenzhen Bay Park", zh: "深圳湾公园" },
    district: { en: "Nanshan / Futian", zh: "南山区／福田区" },
    coordinates: [22.524432, 113.990033], // D2 metro exit, Amap BX10021864
    duration: { en: "1–2 hr", zh: "1–2 小时" },
    description: {
      en: "Take Line 9 to Shenzhen Bay Park and follow the waterfront west toward Houhai. Go in the late afternoon for softer light over the bay.",
      zh: "坐地铁 9 号线到深圳湾公园站，沿海岸往西走向后海。傍晚出发，能看到海湾上柔和的落日余晖。",
    },
    source: "https://www.sz.gov.cn/en_szgov/news/infocus/SZCitywalk/Explore/Attractions/content/post_11857053.html",
  },
  {
    id: "dongmending",
    category: "food",
    name: { en: "Dongmen Ding Food Street", zh: "东门町美食街" },
    district: { en: "Luohu", zh: "罗湖区" },
    coordinates: [22.547189, 114.113958], // Amap B02F38IU9M
    duration: { en: "1–2 hr", zh: "1–2 小时" },
    description: {
      en: "Go with a friend and share your way through the stalls. Look for oyster omelets, ginger pork trotters, and buffalo-milk desserts.",
      zh: "约个朋友一起逛吃，分着尝尝蚵仔煎、猪脚姜和水牛奶甜品。",
    },
    source: "https://www.sz.gov.cn/cn/xxgk/zfxxgj/zwdt/content/post_12217174.html",
  },
  {
    id: "nantou",
    category: "culture",
    name: { en: "Nantou Ancient Town", zh: "南头古城" },
    district: { en: "Nanshan", zh: "南山区" },
    coordinates: [22.546067, 113.916569], // Amap B02F37U89L
    duration: { en: "2–3 hr", zh: "2–3 小时" },
    description: {
      en: "Enter through the old South Gate, then turn down the side lanes for small exhibitions, design shops, and cafés.",
      zh: "从老南门进城，拐进小巷，找找藏在里面的小展览、设计小店和咖啡馆。",
    },
    source: "https://www.sz.gov.cn/en_szgov/travel/areas/content/post_10684425.html",
  },
  {
    id: "huaqiangbei",
    category: "tech",
    name: { en: "Huaqiangbei Electronics Markets", zh: "华强北电子市场" },
    district: { en: "Futian", zh: "福田区" },
    coordinates: [22.544114, 114.082384], // SEG Electronics Market, Amap B02F38ZS3U
    duration: { en: "2–3 hr", zh: "2–3 小时" },
    description: {
      en: "Start at SEG Electronics Market for components, then browse the gadgets in nearby malls. Bring a part number if you have something specific in mind.",
      zh: "先到赛格电子市场逛元器件柜台，再去周边商场看看新奇数码产品。要找特定元件，可以先记下型号。",
    },
    mapQuery: "赛格电子市场",
    source: "https://www.sz.gov.cn/en_szgov/news/infocus/SZCitywalk/Explore/CitywalkRoutes/CyberSZ/content/post_11893874.html",
  },
  {
    id: "dameisha",
    category: "coast",
    name: { en: "Dameisha Beach Park", zh: "大梅沙海滨公园" },
    district: { en: "Yantian", zh: "盐田区" },
    coordinates: [22.595240, 114.303106], // Amap B02F3001AA
    duration: { en: "Half day", zh: "半天" },
    description: {
      en: "Take Line 8 to Dameisha for a sandy beach backed by hills. Leave time for a walk along the Yantian seafront, too.",
      zh: "坐地铁 8 号线到大梅沙，在群山环抱的沙滩上散散步。有空还可以走一段盐田海滨栈道。",
    },
    source: "https://www.sz.gov.cn/en_szgov/news/infocus/park/csgy/content/post_10986843.html",
  },
  {
    id: "dafen",
    category: "culture",
    name: { en: "Dafen Oil Painting Village", zh: "大芬油画村" },
    district: { en: "Longgang", zh: "龙岗区" },
    coordinates: [22.612356, 114.131155], // Amap B02F37VM2F
    duration: { en: "2–3 hr", zh: "2–3 小时" },
    description: {
      en: "Browse painting workshops in the lanes and see what’s on at Dafen Art Museum. Ask a studio about a short painting session if you’d like to try it yourself.",
      zh: "穿过小巷看看画室，再到大芬美术馆看展。想自己动笔，也可以问问画室有没有短时体验课。",
    },
    source: "https://www.sz.gov.cn/en_szgov/aboutsz/photos/content/post_12264255.html",
  },
  {
    id: "shuiwei",
    category: "food",
    name: { en: "Shuiwei 1368", zh: "水围1368文化街区" },
    district: { en: "Futian", zh: "福田区" },
    coordinates: [22.521894, 114.056888], // Amap B0FFLCYPF7
    duration: { en: "1–2 hr", zh: "1–2 小时" },
    description: {
      en: "Come after dark for a late dinner or a drink. The alleys around the 1368 block are full of small restaurants, bars, and night-market stalls.",
      zh: "入夜后来吃顿宵夜，或者喝一杯。1368 街区周围的小巷里有小馆子、酒吧和夜市摊位。",
    },
    source: "https://www.sz.gov.cn/cn/xxgk/zfxxgj/gqdt/content/post_11417779.html",
  },
  {
    id: "lianhua-hill",
    category: "outdoors",
    name: { en: "Lianhua Hill Park", zh: "莲花山公园" },
    district: { en: "Futian", zh: "福田区" },
    coordinates: [22.552144, 114.054799], // Kite Square, Amap B02F38OXYB
    duration: { en: "1–2 hr", zh: "1–2 小时" },
    description: {
      en: "Start near Kite Square and head up to the summit plaza for a view of the Civic Center framed by Futian’s towers.",
      zh: "从风筝广场附近上山，登上山顶广场，沿着市民中心的方向俯瞰福田天际线。",
    },
    source: "https://www.sz.gov.cn/en_szgov/news/infocus/park/csgy/content/post_11190503.html",
  },
  {
    id: "dapeng",
    category: "coast",
    name: { en: "Dapeng Fortress", zh: "大鹏所城" },
    district: { en: "Dapeng New Area", zh: "大鹏新区" },
    coordinates: [22.596944, 114.508866], // South gate, Amap B02F37VP4B
    duration: { en: "Full day", zh: "一天" },
    description: {
      en: "Walk through the south gate and explore the lanes of this Ming-era coastal garrison. Pair it with a seaside stop at nearby Jiaochangwei.",
      zh: "从南门进入这座明代海防古城，沿着老巷慢慢逛，再顺路去附近的较场尾看海。",
    },
    source: "https://www.sz.gov.cn/en_szgov/news/infocus/SZCitywalk/Explore/CitywalkRoutes/VentureSZ/content/post_11894160.html",
  },
  {
    id: "oh-bay",
    category: "tech",
    name: { en: "OH Bay", zh: "欢乐港湾" },
    district: { en: "Bao’an", zh: "宝安区" },
    coordinates: [22.547600, 113.878837], // Amap B0GDFSX0T6
    duration: { en: "2–3 hr", zh: "2–3 小时" },
    description: {
      en: "Browse the open-air shopping complex, then walk the Bao’an waterfront to the Bay Glory Ferris wheel. Time the ride for sunset if the sky is clear.",
      zh: "先逛开放式商场，再沿宝安海滨走到「湾区之光」摩天轮。天气晴朗时，可以赶在日落前坐一圈。",
    },
    source: "https://www.sz.gov.cn/en_szgov/travel/malls/content/post_10549973.html",
  },
  {
    id: "wutong",
    category: "outdoors",
    name: { en: "Wutong Mountain", zh: "梧桐山" },
    district: { en: "Luohu", zh: "罗湖区" },
    coordinates: [22.582309, 114.214500], // Summit, Amap B0HGD77THA
    duration: { en: "Half day", zh: "半天" },
    description: {
      en: "Set aside half a day for the steep forest hike toward Shenzhen’s highest summit. Check the park’s trail notices before picking a route.",
      zh: "留出半天走一段陡峭的林间山路，挑战深圳最高峰。选路线前先看景区的步道公告。",
    },
    mapQuery: "梧桐山风景名胜区",
    source: "https://www.sz.gov.cn/en_szgov/news/infocus/park/zrgy/content/post_10870484.html",
  },
];
