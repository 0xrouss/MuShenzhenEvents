import type { Language } from "../../lib/events/types";
import type { Category } from "./categories";
import type { ExplorePhotoId } from "./photo-credits";

export type LocalizedText = Record<Language, string>;
export type Coordinates = [latitude: number, longitude: number];

export const guideSource = "https://shenzhenmaxxing.com/guide/";

export const guideText = {
  en: {
    title: "Explore Shenzhen",
    intro: "Between muShenzhen events, browse electronics markets, try a robotics demo, or take a break in a waterfront park.",
    thingsToDo: "Things to do",
    category: "Category",
    all: "All places",
    placeCount: (count: number) => `${count} ${count === 1 ? "place" : "places"}`,
    mappedCount: (count: number) => `${count} on the map`,
    map: "Map",
    mapFor: (place: string) => `Map for ${place}`,
    showOnMap: "Show on map",
    showOnMapFor: (place: string) => `Show on map for ${place}`,
    location: "Location",
    locationFor: (place: string) => `Location of ${place}`,
    visitorInfo: "Details",
    visitorInfoFor: (place: string) => `Details for ${place}`,
    appointment: "Appointment needed",
  },
  zh: {
    title: "探索深圳",
    intro: "趁 muShenzhen 活动间隙，逛逛电子市场、看机器人演示，或去海滨公园散散步。",
    thingsToDo: "深圳去哪儿",
    category: "类别",
    all: "全部地点",
    placeCount: (count: number) => `${count} 个地点`,
    mappedCount: (count: number) => `${count} 个已标注`,
    map: "地图",
    mapFor: (place: string) => `${place}的地图`,
    showOnMap: "在地图上显示",
    showOnMapFor: (place: string) => `在地图上显示${place}`,
    location: "位置",
    locationFor: (place: string) => `${place}的位置`,
    visitorInfo: "详情",
    visitorInfoFor: (place: string) => `查看${place}的详情`,
    appointment: "需预约",
  },
};

export type Recommendation = {
  id: string;
  category: Category;
  name: LocalizedText;
  district: LocalizedText;
  description: LocalizedText;
  coordinates?: Coordinates;
  mapQuery?: string;
  photo?: ExplorePhotoId;
  appointment?: boolean;
  source: string;
};

const districts = {
  baoan: { en: "Bao’an", zh: "宝安区" },
  futian: { en: "Futian", zh: "福田区" },
  guangming: { en: "Guangming", zh: "光明区" },
  longgang: { en: "Longgang", zh: "龙岗区" },
  luohu: { en: "Luohu", zh: "罗湖区" },
  nanshan: { en: "Nanshan", zh: "南山区" },
  nanshanFutian: { en: "Nanshan / Futian", zh: "南山区／福田区" },
} satisfies Record<string, LocalizedText>;

// Coordinates use WGS84. Indoor venues may use the published pin for their building or park.
export const recommendations: readonly Recommendation[] = [
  {
    id: "dji-flagship-store",
    category: "tech",
    name: { en: "DJI Flagship Store", zh: "大疆旗舰店（欢乐海岸）" },
    district: districts.nanshan,
    coordinates: [22.524888, 113.986969], // Amap B0FFGKME01
    description: {
      en: "Try DJI drones and cameras at the OCT Harbour flagship.",
      zh: "在欢乐海岸的大疆旗舰店体验无人机和相机。",
    },
    mapQuery: "DJI大疆旗舰店(深圳欢乐海岸)",
    photo: "oct-harbour",
    source: `${guideSource}drones/dji-flagship-store/`,
  },
  {
    id: "talent-park-meituan-drones",
    category: "tech",
    name: { en: "Meituan Drone Delivery", zh: "美团无人机配送（潮汐广场）" },
    district: districts.nanshan,
    coordinates: [22.516456, 113.942601], // Amap B0FFK846X8
    description: {
      en: "Order through Meituan and collect the delivery from the drone cabinet at Tide Square.",
      zh: "在美团下单，到人才公园潮汐广场的无人机取餐柜取餐。",
    },
    mapQuery: "深圳人才公园-潮汐广场",
    photo: "shenzhen-talent-park",
    source: `${guideSource}drones/talent-park-meituan-drones/`,
  },
  {
    id: "insta360-experience-store",
    category: "tech",
    name: { en: "Insta360 Flagship Store", zh: "影石 Insta360 旗舰店（前海壹方城）" },
    district: districts.baoan,
    coordinates: [22.556392, 113.882518], // Amap B0MA1CFHIT
    description: {
      en: "Try action cameras and 360-degree cameras at the Qianhai Uniwalk store.",
      zh: "在前海壹方城门店体验运动相机和全景相机。",
    },
    mapQuery: "影石Insta360深圳壹方城直营旗舰店",
    photo: "baoan-uniwalk",
    source: `${guideSource}drones/insta360-experience-store/`,
  },
  {
    id: "seg-electronics-market",
    category: "tech",
    name: { en: "SEG Electronics Market", zh: "赛格电子市场" },
    district: districts.futian,
    coordinates: [22.544114, 114.082384], // Amap B02F38ZS3U
    description: {
      en: "Browse components, modules and accessories from the vendors inside SEG Plaza.",
      zh: "到赛格广场找电子元器件、模块和配件。",
    },
    mapQuery: "赛格电子市场(赛格广场店)",
    photo: "seg-electronics-market",
    source: `${guideSource}electronics/seg-electronics-market/`,
  },
  {
    id: "huaqiangbei-street",
    category: "tech",
    name: { en: "Huaqiangbei Commercial Street", zh: "华强北商业街" },
    district: districts.futian,
    coordinates: [22.543750, 114.081775], // Amap BY0001NB4T
    description: {
      en: "Walk the pedestrian street between Shenzhen’s electronics malls and repair shops.",
      zh: "沿着华强北步行街逛电子商场和维修店。",
    },
    mapQuery: "华强北商业街(赛格广场西南)",
    photo: "huaqiangbei",
    source: `${guideSource}electronics/huaqiangbei-street/`,
  },
  {
    id: "rokid-mixc",
    category: "tech",
    name: { en: "Rokid (MixC Shenzhen Bay)", zh: "乐奇 Rokid（深圳湾万象城）" },
    district: districts.nanshan,
    coordinates: [22.518498, 113.939529], // Shenzhen Bay MixC, Amap B02F38ZQUM
    description: {
      en: "Try Rokid’s display glasses at its Shenzhen Bay MixC shop.",
      zh: "到深圳湾万象城体验乐奇的显示眼镜。",
    },
    mapQuery: "乐奇Rokid专卖店(深圳湾万象城店)",
    photo: "shenzhen-bay-mixc",
    source: `${guideSource}electronics/rokid-mixc/`,
  },
  {
    id: "xiaomi-store-nanshan",
    category: "tech",
    name: { en: "Xiaomi Store (Shenzhen Headquarters)", zh: "小米之家（小米国际总部店）" },
    district: districts.nanshan,
    coordinates: [22.518949, 113.942723], // Xiaomi Shenzhen headquarters, Mapcarta W1413815809
    description: {
      en: "See Xiaomi’s phones, smart-home products and cars in its Shenzhen flagship showroom.",
      zh: "在深圳旗舰店体验小米手机、智能家居产品和汽车。",
    },
    mapQuery: "小米之家(小米国际总部店)",
    photo: "xiaomi-headquarters",
    source: `${guideSource}evs/xiaomi-store-nanshan/`,
  },
  {
    id: "jd-electronics-city-huaqiangbei",
    category: "tech",
    name: { en: "JD Electronics Flagship (Huaqiangbei)", zh: "京东电器（华强北旗舰店）" },
    district: districts.futian,
    coordinates: [22.551085, 114.082864], // Qunxing Plaza flagship, Amap B0L2ZC3ZIF
    description: {
      en: "Browse electronics and home appliances at the Qunxing Plaza flagship.",
      zh: "在群星广场的京东电器旗舰店逛家电和数码产品。",
    },
    mapQuery: "京东电器家电家居旗舰店(深圳华强北店)",
    photo: "jd-electronics-city-huaqiangbei",
    source: `${guideSource}electronics/jd-electronics-city-huaqiangbei/`,
  },
  {
    id: "jd-mall-nanshan",
    category: "tech",
    name: { en: "JD MALL (Nanshan)", zh: "京东 MALL（深圳南山店）" },
    district: districts.nanshan,
    coordinates: [22.521667, 113.924314], // Nanshan JD MALL building, Amap B0LUFU3FVZ
    description: {
      en: "Compare appliances and electronics at the large Nanhai Avenue showroom.",
      zh: "到南海大道的京东 MALL 比较各类家电和电子产品。",
    },
    mapQuery: "京东MALL(深圳南山店)",
    photo: "jd-mall-nanshan",
    source: `${guideSource}electronics/jd-mall-nanshan/`,
  },
  {
    id: "nio-house-futian",
    category: "tech",
    name: { en: "NIO House Shenzhen", zh: "蔚来中心（深业上城）" },
    district: districts.futian,
    coordinates: [22.559795, 114.065184], // UpperHills, Amap B02F38RA75
    description: {
      en: "See NIO’s electric cars at its showroom in UpperHills.",
      zh: "在深业上城的蔚来展厅看电动汽车。",
    },
    mapQuery: "蔚来中心(深圳深业上城)",
    photo: "upperhills",
    source: `${guideSource}evs/nio-house-futian/`,
  },
  {
    id: "huawei-store-mixc-world",
    category: "tech",
    name: { en: "Huawei Flagship Store (MixC World)", zh: "华为旗舰店（深圳万象天地）" },
    district: districts.nanshan,
    coordinates: [22.544768, 113.950738], // Amap B0FFKL4I0P
    description: {
      en: "Explore Huawei’s devices and connected-car displays at MixC World.",
      zh: "到万象天地旗舰店体验华为设备和智能汽车展品。",
    },
    mapQuery: "华为旗舰店(深圳万象天地)",
    photo: "huawei-mixc-world",
    source: `${guideSource}evs/huawei-store-mixc-world/`,
  },
  {
    id: "seeed-studio-store",
    category: "tech",
    name: { en: "Seeed Studio Store", zh: "矽递科技门店（华强电子世界）" },
    district: districts.futian,
    coordinates: [22.543652, 114.079826], // Huaqiang Electronics World, Amap B0FFHSF0O3
    description: {
      en: "Look for development boards, sensors and maker kits inside Huaqiang Electronics World.",
      zh: "在华强电子世界找开发板、传感器和创客套件。",
    },
    mapQuery: "华强电子世界(华强大厦店)",
    photo: "huaqiang-electronics-world",
    source: `${guideSource}hardware/seeed-studio-store/`,
  },
  {
    id: "inno100",
    category: "tech",
    name: { en: "INNO100", zh: "INNO100 全球创新旗舰店" },
    district: districts.nanshan,
    coordinates: [22.514957, 113.940155], // Shenzhen Bay Culture Plaza, Amap B0HBKSP9FS
    description: {
      en: "Try crowdfunded gadgets and maker products in the north hall of Shenzhen Bay Culture Plaza.",
      zh: "在深圳湾文化广场北馆体验众筹科技产品和创客设备。",
    },
    mapQuery: "INNO100全球创新旗舰店",
    photo: "shenzhen-bay-culture-plaza",
    source: `${guideSource}hardware/inno100/`,
  },
  {
    id: "bambu-lab-mixc",
    category: "tech",
    name: { en: "Bambu Lab Flagship", zh: "拓竹 3D 打印旗舰店" },
    district: districts.nanshan,
    coordinates: [22.516902, 113.941323], // Amap B0L2HCBD1D
    description: {
      en: "See 3D printers, materials and sample prints at the Shenzhen Bay MixC store.",
      zh: "在深圳湾万象城的拓竹门店看 3D 打印机、耗材和样品。",
    },
    mapQuery: "拓竹3D打印旗舰店(深圳湾万象城店)",
    photo: "bambu-lab",
    source: `${guideSource}hardware/bambu-lab-mixc/`,
  },
  {
    id: "pollyfab-mixc",
    category: "tech",
    name: { en: "PollyFab", zh: "POLLYFAB（深圳湾万象城）" },
    district: districts.nanshan,
    coordinates: [22.520203, 113.936004], // Shenzhen Bay MixC D wing, Amap B0L2HCBD0Q
    description: {
      en: "Browse shoes and other 3D-printed products in Shenzhen Bay MixC’s D wing.",
      zh: "到深圳湾万象城 D 区看 3D 打印鞋和其他成品。",
    },
    mapQuery: "POLLYFAB(深圳湾万象城D区)",
    photo: "shenzhen-bay-mixc-d",
    source: `${guideSource}hardware/pollyfab-mixc/`,
  },
  {
    id: "troublemaker-shenzhen",
    category: "tech",
    name: { en: "TroubleMaker Shenzhen", zh: "TroubleMaker 深圳创客空间" },
    district: districts.futian,
    coordinates: [22.544197, 114.083193], // TroubleMaker Shenzhen contact page
    description: {
      en: "Book a tour of the hardware prototyping workshop at Black Ark in Huaqiangbei.",
      zh: "预约参观华强北黑方舟的硬件原型工作室。",
    },
    mapQuery: "电子科技大厦D座",
    appointment: true,
    photo: "troublemaker-shenzhen",
    source: `${guideSource}hardware/troublemaker-shenzhen/`,
  },
  {
    id: "chaihuo-makerspace",
    category: "tech",
    name: { en: "Chaihuo Makerspace", zh: "柴火创客空间" },
    district: districts.nanshan,
    coordinates: [22.578900, 113.935418], // Vanke Design Commune, Amap B0FFHMRQ6E
    description: {
      en: "Arrange a visit to the maker workshop at Vanke Design Commune in Xili.",
      zh: "预约参观西丽万科云城设计公社内的创客工作室。",
    },
    mapQuery: "柴火创客空间(万科云城设计公社)",
    appointment: true,
    photo: "design-commune",
    source: `${guideSource}hardware/chaihuo-makerspace/`,
  },
  {
    id: "powerhouse-shenzhen",
    category: "tech",
    name: { en: "Powerhouse Shenzhen", zh: "Powerhouse 深圳" },
    district: districts.baoan,
    coordinates: [22.677533, 113.806956], // Powerhouse's published Amap pin, B0MR1REU45
    description: {
      en: "Book a visit to a hardware engineering workshop in Fuyong.",
      zh: "预约参观福永的硬件工程工作室。",
    },
    appointment: true,
    photo: "powerhouse-shenzhen",
    source: `${guideSource}hardware/powerhouse-shenzhen/`,
  },
  {
    id: "seeed-studio",
    category: "tech",
    name: { en: "Seeed Studio Headquarters", zh: "矽递科技总部" },
    district: districts.nanshan,
    coordinates: [22.577002, 113.922339], // TCL International E City Building G3, OSM way 1302084559
    description: {
      en: "Arrange a visit to Seeed’s open-hardware headquarters in Xili.",
      zh: "预约参观矽递科技位于西丽的开源硬件总部。",
    },
    mapQuery: "TCL国际E城G3栋",
    appointment: true,
    photo: "seeed-studio",
    source: `${guideSource}hardware/seeed-studio/`,
  },
  {
    id: "shenzhen-light-show",
    category: "culture",
    name: { en: "Shenzhen Light Show (Civic Center)", zh: "深圳灯光秀（市民中心）" },
    district: districts.futian,
    coordinates: [22.546396, 114.054504], // Shenzhen Civic Center, Amap B02F300690
    description: {
      en: "Watch the towers light up from Civic Center Plaza. Check the viewing-zone booking before going.",
      zh: "到市民中心广场看楼宇灯光秀，出发前查看观赏区预约要求。",
    },
    mapQuery: "市民中心广场",
    photo: "shenzhen-light-show",
    source: `${guideSource}must-see/shenzhen-light-show/`,
  },
  {
    id: "ping-an-observation",
    category: "culture",
    name: { en: "Ping An Free Sky", zh: "平安金融中心云际观光层" },
    district: districts.futian,
    coordinates: [22.536477, 114.050071], // Amap B0FFK7OXTF
    description: {
      en: "See Shenzhen from the observation deck at Ping An Finance Center.",
      zh: "登上平安金融中心观光层，俯瞰深圳。",
    },
    mapQuery: "深圳平安金融中心云际观光层",
    photo: "ping-an-free-sky",
    source: `${guideSource}must-see/ping-an-observation/`,
  },
  {
    id: "sz-science-tech-museum-guangming",
    category: "culture",
    name: { en: "Shenzhen Science & Technology Museum", zh: "深圳科学技术馆" },
    district: districts.guangming,
    coordinates: [22.775053, 113.938645], // Amap B0HGKOJD8U
    description: {
      en: "Visit the interactive science exhibits at the Guangming museum and check ticket availability first.",
      zh: "到光明馆体验互动科普展，出发前查看门票。",
    },
    photo: "guangming-museum",
    source: `${guideSource}must-see/sz-science-tech-museum-guangming/`,
  },
  {
    id: "nantou-ancient-town",
    category: "culture",
    name: { en: "Nantou Ancient Town", zh: "南头古城" },
    district: districts.nanshan,
    coordinates: [22.546067, 113.916569], // Amap B02F37U89L
    description: {
      en: "Wander the old lanes between small exhibitions, shops and cafés.",
      zh: "沿古城小巷逛小型展览、商店和咖啡馆。",
    },
    photo: "nantou",
    source: `${guideSource}must-see/nantou-ancient-town/`,
  },
  {
    id: "oct-loft",
    category: "culture",
    name: { en: "OCT-LOFT", zh: "华侨城创意文化园" },
    district: districts.nanshan,
    coordinates: [22.540251, 113.988511], // Amap B02F37UD4F
    description: {
      en: "Explore galleries, studios and cafés in the converted industrial park.",
      zh: "逛逛旧厂房改造的画廊、工作室和咖啡馆。",
    },
    photo: "oct-loft",
    source: `${guideSource}must-see/oct-loft/`,
  },
  {
    id: "zhongshuge-oh-bay",
    category: "coast",
    name: { en: "Zhongshuge (OH Bay)", zh: "钟书阁（欢乐港湾店）" },
    district: districts.baoan,
    coordinates: [22.546186, 113.882869], // Amap B0H0KZILHL
    description: {
      en: "Browse the waterfront bookstore with its spiral shelves and mirrored ceiling.",
      zh: "到欢乐港湾逛书店，看看螺旋书架和镜面天花板。",
    },
    mapQuery: "钟书阁(欢乐港湾店)",
    photo: "oh-bay-mall",
    source: `${guideSource}must-see/zhongshuge-oh-bay/`,
  },
  {
    id: "bay-glory-ferris-wheel",
    category: "coast",
    name: { en: "Bay Glory Ferris Wheel", zh: "湾区之光摩天轮" },
    district: districts.baoan,
    coordinates: [22.544179, 113.883040], // Amap B0FFMH929J
    description: {
      en: "Take a ride on the observation wheel by the OH Bay waterfront.",
      zh: "在欢乐港湾的海边坐摩天轮看景。",
    },
    photo: "oh-bay",
    source: `${guideSource}must-see/zhongshuge-oh-bay/`,
  },
  {
    id: "gangxia-north-station",
    category: "culture",
    name: { en: "Gangxia North Station", zh: "岗厦北站" },
    district: districts.futian,
    coordinates: [22.541029, 114.062845], // Amap BV10249998
    description: {
      en: "Look up at the skylit atrium above the metro concourse.",
      zh: "在地铁站大厅抬头看有天窗的中央中庭。",
    },
    mapQuery: "岗厦北(地铁站)",
    photo: "gangxia-north",
    source: `${guideSource}must-see/gangxia-north-station/`,
  },
  {
    id: "engineai-experience",
    category: "tech",
    name: { en: "EngineAI Experience Store", zh: "众擎机器人体验店（深业上城）" },
    district: districts.futian,
    coordinates: [22.560295, 114.065069], // UpperHills, Amap B0LGCARG9J
    description: {
      en: "See EngineAI humanoid robots at the UpperHills showroom.",
      zh: "到深业上城展厅看众擎的人形机器人。",
    },
    mapQuery: "众擎机器人零售旗舰店(深业上城店)",
    photo: "upperhills",
    source: `${guideSource}robotics/engineai-experience/`,
  },
  {
    id: "future-era-robot-6s",
    category: "tech",
    name: { en: "Future Era Robot 6S", zh: "未来时代机器人 6S 店" },
    district: districts.longgang,
    coordinates: [22.606377, 114.055444], // Amap B0LRTRAL6P
    description: {
      en: "See robot demonstrations and service counters at the Star River WORLD shop.",
      zh: "在星河 WORLD 的门店看机器人演示和服务柜台。",
    },
    mapQuery: "全球首家机器人6S店",
    photo: "galaxy-world",
    source: `${guideSource}robotics/future-era-robot-6s/`,
  },
  {
    id: "talent-park-robot-barista",
    category: "tech",
    name: { en: "Robot Barista (Talent Park)", zh: "爱宝智魔方（深圳人才公园）" },
    district: districts.nanshan,
    coordinates: [22.514372, 113.942085], // Shenzhen Talent Park, Amap B0FFI1VATT
    description: {
      en: "Order a drink from the robot coffee kiosk in Talent Park.",
      zh: "在深圳人才公园的机器人咖啡亭点一杯饮品。",
    },
    mapQuery: "爱宝智魔方(深圳人才公园店)",
    photo: "shenzhen-talent-park",
    source: `${guideSource}robotics/talent-park-robot-barista/`,
  },
  {
    id: "robotuo-sz-robox",
    category: "tech",
    name: { en: "ROBOTUO / Robot Valley", zh: "ROBOTUO 机器人谷" },
    district: districts.nanshan,
    coordinates: [22.574524, 113.948910], // Nanshan Zhigu Tower, OpenStreetMap way 1432686552
    description: {
      en: "Reserve a visit to the robotics showroom at Nanshan Zhigu Tower.",
      zh: "预约参观南山智谷大厦的机器人展厅。",
    },
    mapQuery: "南山智谷大厦",
    appointment: true,
    photo: "robotuo-sz-robox",
    source: `${guideSource}robotics/robotuo-sz-robox/`,
  },
  {
    id: "blend-cafe-yannan",
    category: "food",
    name: { en: "BLEND Café (Yannan)", zh: "blend 咖啡部落（燕南店）" },
    district: districts.futian,
    coordinates: [22.547078, 114.088965], // Trip.com place 22629459, Amap coordinates
    description: {
      en: "A Shenzhen coffee and brunch spot near Yannan Station.",
      zh: "燕南站附近的深圳本地咖啡和早午餐门店。",
    },
    mapQuery: "blend咖啡部落(燕南店)",
    photo: "blend-cafe-yannan",
    source: `${guideSource}cafes/blend-cafe/`,
  },
  {
    id: "blend-cafe-one-avenue",
    category: "food",
    name: { en: "BLEND Café (One Avenue)", zh: "blend 咖啡部落（卓悦中心店）" },
    district: districts.futian,
    coordinates: [22.540537, 114.059187], // Amap B0I32HJRVE
    description: {
      en: "Stop for coffee or brunch at the One Avenue branch.",
      zh: "到卓悦中心门店喝杯咖啡或吃早午餐。",
    },
    mapQuery: "blend咖啡部落(卓悦中心店)",
    photo: "one-avenue",
    source: `${guideSource}cafes/blend-cafe/`,
  },
  {
    id: "blend-cafe-chegongmiao",
    category: "food",
    name: { en: "BLEND Café (Chegongmiao)", zh: "blend 咖啡部落（车公庙店）" },
    district: districts.futian,
    coordinates: [22.534715, 114.020086], // Coffee Map, Amap B0FFHFBWLX
    description: {
      en: "Find this BLEND branch in the Chegongmiao area of Futian.",
      zh: "在福田车公庙逛这家 BLEND 咖啡门店。",
    },
    mapQuery: "blend咖啡部落(车公庙店)",
    photo: "blend-cafe-chegongmiao",
    source: `${guideSource}cafes/blend-cafe/`,
  },
  {
    id: "blend-cafe-hanjing",
    category: "food",
    name: { en: "BLEND Café (Hanjing Finance Center)", zh: "blend 咖啡部落（汉京金融中心店）" },
    district: districts.nanshan,
    coordinates: [22.543378, 113.931336], // Coffee Map, Amap B0KGTSDLHB
    description: {
      en: "Coffee and brunch in the Hanjing Finance Center.",
      zh: "在汉京金融中心喝咖啡和吃早午餐。",
    },
    mapQuery: "blend咖啡部落(汉京金融中心店)",
    photo: "hanjing-finance-center",
    source: `${guideSource}cafes/blend-cafe/`,
  },
  {
    id: "blend-cafe-nanshan",
    category: "food",
    name: { en: "BLEND Café (Nanshan Book City)", zh: "blend 咖啡部落（南山书城店）" },
    district: districts.nanshan,
    coordinates: [22.522782, 113.923117], // Coffee Map, Amap B0G1RS1KDC
    description: {
      en: "A BLEND branch near Nanshan Book City.",
      zh: "南山书城附近的 BLEND 咖啡门店。",
    },
    mapQuery: "blend咖啡部落(南山书城店)",
    photo: "blend-cafe-nanshan",
    source: `${guideSource}cafes/blend-cafe/`,
  },
  {
    id: "blend-cafe-sea-world",
    category: "food",
    name: { en: "BLEND Café (Sea World)", zh: "blend 咖啡部落（海上世界店）" },
    district: districts.nanshan,
    coordinates: [22.483536, 113.907836], // 5 Taizi Road, Times Plaza II, Amap B02F306P3Q
    description: {
      en: "Stop for coffee in Shekou’s Sea World area.",
      zh: "到蛇口海上世界附近喝杯咖啡。",
    },
    mapQuery: "blend咖啡部落(海上世界店)",
    photo: "sea-world",
    source: `${guideSource}cafes/blend-cafe/`,
  },
  {
    id: "sanchi-coffee",
    category: "food",
    name: { en: "Sanchi Coffee", zh: "三尺珈琲铺" },
    district: districts.futian,
    coordinates: [22.560910, 114.096604], // Baidu Maps storefront, converted to WGS84
    description: {
      en: "Try beans roasted in-house at a small café near Yuanling Station.",
      zh: "到园岭站附近的小店尝尝自家烘焙的咖啡豆。",
    },
    mapQuery: "三尺珈琲铺",
    photo: "sanchi-coffee",
    source: `${guideSource}cafes/sanchi-coffee/`,
  },
  {
    id: "muma-working-coffee",
    category: "food",
    name: { en: "Muma Working Coffee", zh: "木嘛 workingcoffee（园博园店）" },
    district: districts.futian,
    coordinates: [22.535891, 113.998962], // Garden Expo Park south gate, Amap B02F37VY4U
    description: {
      en: "A courtyard café with work seating inside Shenzhen Garden Expo Park.",
      zh: "园博园内的一家院落咖啡馆，设有办公座位。",
    },
    mapQuery: "木嘛workingcoffee(园博园店)",
    photo: "garden-expo-park",
    source: `${guideSource}cafes/muma-working-coffee/`,
  },
  {
    id: "yichi-garden-expo-park",
    category: "food",
    name: { en: "Yichi Garden (Garden Expo Park)", zh: "一尺花园（深圳园博园店）" },
    district: districts.futian,
    coordinates: [22.543467, 113.998150], // Canada Moon Garden, Baidu Maps a37d26a34018d8d1f03cbae2
    description: {
      en: "Have coffee by the garden and lotus pond at this Garden Expo Park branch.",
      zh: "在园博园这家门店的花园和荷塘边喝咖啡。",
    },
    photo: "garden-expo-park",
    source: `${guideSource}cafes/yichi-garden-expo-park/`,
  },
  {
    id: "gee-coffee-oct-loft",
    category: "food",
    name: { en: "Gee Coffee Roasters (OCT-LOFT)", zh: "Gee Coffee Roasters（华侨城店）" },
    district: districts.nanshan,
    coordinates: [22.543800, 113.987220], // OCT-LOFT north section, Amap B0FFFWUJKZ
    description: {
      en: "Find this specialty roaster in OCT-LOFT’s north section.",
      zh: "到华侨城创意文化园北区找这家精品咖啡烘焙店。",
    },
    mapQuery: "GeeCoffeeRoasters(华侨城店)",
    photo: "oct-loft",
    source: `${guideSource}cafes/gee-coffee-oct-loft/`,
  },
  {
    id: "akimbo-xili-design-commune",
    category: "food",
    name: { en: "Akimbo (Xili)", zh: "Akimbo（西丽店）" },
    district: districts.nanshan,
    coordinates: [22.578900, 113.935418], // Vanke Design Commune, Amap B0FFHMRQ6E
    description: {
      en: "Get coffee at the design commune in Xili.",
      zh: "到西丽的设计公社喝一杯咖啡。",
    },
    mapQuery: "akimbo(西丽店)",
    photo: "design-commune",
    source: `${guideSource}cafes/akimbo-xili-design-commune/`,
  },
  {
    id: "lianhua-mountain",
    category: "outdoors",
    name: { en: "Lianhua Mountain Park", zh: "莲花山公园" },
    district: districts.futian,
    coordinates: [22.552144, 114.054799], // Kite Square, Amap B02F38OXYB
    description: {
      en: "Walk up to the summit plaza for a view over Civic Center and Futian.",
      zh: "走到山顶广场，俯瞰市民中心和福田天际线。",
    },
    photo: "lianhua-hill",
    source: `${guideSource}nature/lianhua-mountain/`,
  },
  {
    id: "xiangmi-park",
    category: "outdoors",
    name: { en: "Xiangmi Park", zh: "香蜜公园" },
    district: districts.futian,
    coordinates: [22.549456, 114.017044], // Amap B0FFG1V706
    description: {
      en: "Walk the paths around the ponds and gardens in Futian.",
      zh: "在福田的公园里沿着池塘和花园散步。",
    },
    photo: "xiangmi-park",
    source: `${guideSource}nature/xiangmi-park/`,
  },
  {
    id: "xiangmihu-apec-venue",
    category: "outdoors",
    name: { en: "Xiangmihu (APEC Venue)", zh: "香蜜湖（APEC 会址）" },
    district: districts.futian,
    coordinates: [22.547348, 114.024101], // Shenzhen International Exchange Center, OSM way 1080860977
    description: {
      en: "See the conference district around Shenzhen International Exchange Center and check public access before visiting.",
      zh: "到深圳国际交流中心一带看会址周边，出发前确认开放区域。",
    },
    mapQuery: "深圳国际交流中心",
    photo: "shenzhen-exchange-center",
    source: `${guideSource}nature/xiangmihu-apec-venue/`,
  },
  {
    id: "shenzhen-bay-park",
    category: "outdoors",
    name: { en: "Shenzhen Bay Park", zh: "深圳湾公园" },
    district: districts.nanshanFutian,
    coordinates: [22.524432, 113.990033], // D2 metro exit, Amap BX10021864
    description: {
      en: "Walk or cycle along the bay. The pin is at the waterfront metro exit.",
      zh: "沿着深圳湾散步或骑车。地图标在靠海的地铁出口。",
    },
    mapQuery: "深圳湾公园地铁站D2口",
    photo: "shenzhen-bay",
    source: `${guideSource}nature/shenzhen-bay-park/`,
  },
  {
    id: "shenzhen-talent-park",
    category: "outdoors",
    name: { en: "Shenzhen Talent Park", zh: "深圳人才公园" },
    district: districts.nanshan,
    coordinates: [22.514372, 113.942085], // Amap B0FFI1VATT
    description: {
      en: "Walk the lakeside paths below the Houhai skyline.",
      zh: "沿着后海高楼下的湖边步道散步。",
    },
    photo: "shenzhen-talent-park",
    source: `${guideSource}nature/shenzhen-talent-park/`,
  },
  {
    id: "wutong-mountain",
    category: "outdoors",
    name: { en: "Wutong Mountain (North Gate)", zh: "梧桐山北门" },
    district: districts.luohu,
    coordinates: [22.592537, 114.190912], // North gate, Amap B02F37VMLK
    description: {
      en: "Start at the north gate for a hike toward Shenzhen’s highest summit.",
      zh: "从北门出发，徒步前往深圳最高峰。",
    },
    mapQuery: "广东梧桐山风景名胜区北门",
    photo: "wutong",
    source: `${guideSource}nature/wutong-mountain/`,
  },
  {
    id: "fairy-lake-botanical-garden",
    category: "outdoors",
    name: { en: "Fairy Lake Botanical Garden", zh: "深圳仙湖植物园" },
    district: districts.luohu,
    coordinates: [22.579241, 114.169852], // Amap B02F37T4NJ
    description: {
      en: "Explore the gardens at the foot of Wutong Mountain and visit Hongfa Temple inside the park.",
      zh: "在梧桐山脚下逛植物园，也可以参观园内的弘法寺。",
    },
    photo: "fairy-lake",
    source: `${guideSource}nature/fairy-lake-botanical-garden/`,
  },
  {
    id: "gangwan-yihao-spa",
    category: "spas",
    name: { en: "Gangwan Yihao Spa Club", zh: "港湾一号美食水疗会" },
    district: districts.futian,
    coordinates: [22.514113, 114.056684], // Amap B0G3758I1Z
    description: {
      en: "A Futian bathhouse with spa treatments and food.",
      zh: "福田的一家水疗会所，提供水疗和餐饮。",
    },
    photo: "gangwan-yihao-spa",
    source: `${guideSource}spa/gangwan-yihao-spa/`,
  },
  {
    id: "shuiguo-plus-shenzhen",
    category: "spas",
    name: { en: "Shuiguo+ Shenzhen Flagship", zh: "水裹+（深圳旗舰店）" },
    district: districts.futian,
    coordinates: [22.524222, 114.038261], // Qunar attraction 2890037323
    description: {
      en: "Visit the Futian bathhouse for a soak and buffet.",
      zh: "到福田这家汤泉店泡澡、吃自助餐。",
    },
    mapQuery: "水裹+(深圳旗舰店)",
    photo: "shuiguo-plus-shenzhen",
    source: `${guideSource}spa/shuiguo-plus-shenzhen/`,
  },
  {
    id: "tangqi-tenz-futian",
    category: "spas",
    name: { en: "Tangqi TENZ", zh: "汤崎 · 汤泉生活" },
    district: districts.futian,
    coordinates: [22.519456, 114.067483], // Amap B0H1OSR3JV
    description: {
      en: "A bathing and wellness venue near Futian Port.",
      zh: "福田口岸附近的汤泉休闲会所。",
    },
    photo: "tangqi-tenz-futian",
    source: `${guideSource}spa/tangqi-tenz-futian/`,
  },
];
