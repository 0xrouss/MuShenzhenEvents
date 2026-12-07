import type { Language } from "../../../lib/events/types";
import type { Coordinates } from "../recommendations";

type LocalizedText = Record<Language, string>;
type DateRange = { start: string; end?: string };

type MakerEvent = {
  id: string;
  name: LocalizedText;
  image: { cover: string; thumbnail: string };
  dates: readonly DateRange[];
  hours?: string;
  venue: LocalizedText;
  mapQuery?: string;
  coordinates?: Coordinates;
  description: LocalizedText;
  source: string;
};

export type MakerOccurrence = Omit<MakerEvent, "dates"> & DateRange;
export type MakerDay = { day: string; events: MakerOccurrence[] };

export const makerEvents: readonly MakerEvent[] = [
  {
    id: "dmp-expo",
    name: { en: "DMP Greater Bay Area Industrial Expo", zh: "DMP 大湾区工业博览会" },
    // Show floor photo from https://www.dmpexpo.com/
    image: { cover: "/maker-events/dmp-expo.webp", thumbnail: "/maker-events/dmp-expo-thumbnail.webp" },
    dates: [{ start: "2026-12-03", end: "2026-12-06" }],
    venue: { en: "Shenzhen World Exhibition & Convention Center, 1 Zhancheng Rd, Bao’an", zh: "深圳国际会展中心（宝安区展城路 1 号）" },
    mapQuery: "深圳国际会展中心（宝安）",
    coordinates: [22.700480, 113.769070], // OpenStreetMap way 1005694758
    description: {
      en: "See industrial automation, machining and 3D printing. Dec 3–5, 09:30–17:00. Dec 6, 09:30–14:00. Last entry is one hour before closing. Admission is free for trade visitors. You can use a passport for online registration and badge pickup.",
      zh: "参观工业自动化、机械加工和 3D 打印展区。12 月 3 至 5 日 09:30–17:00，12 月 6 日 09:30–14:00。每日闭馆前一小时停止入场。专业观众免费，可凭护照预登记和现场领证。",
    },
    source: "https://dmpsz.com/qa",
  },
  {
    id: "szdiy",
    name: { en: "SZDIY Open Meetup", zh: "深圳DIY 开放聚会" },
    // Weekly meetup photo from https://szdiy.org/history
    image: { cover: "/maker-events/szdiy.webp", thumbnail: "/maker-events/szdiy-thumbnail.webp" },
    dates: [{ start: "2026-12-03" }, { start: "2026-12-10" }, { start: "2026-12-17" }],
    hours: "19:00–22:00",
    venue: { en: "Room 314-E, HKUST Shenzhen IER Building, 9 Yuexing 1st Road, Nanshan", zh: "南山区粤兴一道 9 号香港科技大学产学研大楼 314-E 室" },
    mapQuery: "香港科技大学深圳产学研大楼",
    coordinates: [22.533970, 113.938370], // OpenStreetMap way 215919957
    description: {
      en: "Bring a project or come hear what Shenzhen’s open hardware and software community is building. The Thursday meetup is free and open to drop-ins.",
      zh: "带上自己的项目，或来听听深圳的开源软硬件爱好者最近在做什么。周四聚会免费，可直接到场。",
    },
    source: "https://szdiy.org/meetup",
  },
  {
    id: "kickstarter",
    name: { en: "2026 Kickstarter China Creators Summit", zh: "2026 Kickstarter 中国创造者年会" },
    image: { cover: "/maker-events/kickstarter.webp", thumbnail: "/maker-events/kickstarter-thumbnail.webp" },
    dates: [{ start: "2026-12-05" }],
    hours: "14:30–17:30",
    venue: { en: "Shenzhen · venue shared with approved attendees", zh: "深圳 · 审核通过后获取地址" },
    description: {
      en: "Meet creators who launch products through crowdfunding and try some of their projects. Registration has closed.",
      zh: "认识通过众筹发布产品的创造者，现场体验他们的项目。报名已截止。",
    },
    source: "https://www.huodongxing.com/event/3886971285111",
  },
  {
    id: "qualcomm-robotics",
    name: { en: "Qualcomm Embodied AI and Robotics Developer Conference", zh: "高通具身智能与机器人开发者大会" },
    image: { cover: "/maker-events/qualcomm-robotics.webp", thumbnail: "/maker-events/qualcomm-robotics-thumbnail.webp" },
    dates: [{ start: "2026-12-08" }],
    hours: "09:00–18:00",
    venue: { en: "Bolin Ballroom, 3F, Sheraton Shenzhen Nanshan, 4088 Liuxian Blvd", zh: "深圳博林天瑞喜来登酒店 3 楼博林宴会厅（南山区留仙大道 4088 号）" },
    mapQuery: "深圳博林天瑞喜来登酒店",
    coordinates: [22.586050, 113.966920], // OpenStreetMap way 1021451967
    description: {
      en: "Explore Qualcomm’s robotics platforms, SDKs and development tools. The program includes more than 90 demos across three exhibition zones and the robotics competition awards. Apply to attend.",
      zh: "了解高通机器人平台、SDK 和开发工具。大会设有三大展区、90 多项演示，并将颁发机器人大赛奖项。参加活动需申请报名。",
    },
    source: "https://events.waytoagi.com/events/e_5b4351dc80",
  },
  {
    id: "maker-faire",
    name: { en: "Maker Faire Shenzhen 2026", zh: "2026 深圳创客嘉年华" },
    image: { cover: "/maker-events/maker-faire.webp", thumbnail: "/maker-events/maker-faire-thumbnail.webp" },
    dates: [{ start: "2026-12-12", end: "2026-12-13" }],
    venue: { en: "Vanke Design Commune, Dashi 2nd Road, Nanshan", zh: "南山区大石二路万科云设计公社" },
    mapQuery: "万科云设计公社",
    coordinates: [22.578900, 113.935418], // Vanke Design Commune
    description: {
      en: "Meet the makers behind robots and open hardware projects. The Innovation Forum runs Dec 12, 09:30–12:00 and 14:00–17:00, at the Maker Garden Stage. Alpha Camp has 37 sessions over two days. Pass holders can reserve sessions now.",
      zh: "看机器人和开源硬件展品，与创客交流。创新论坛于 12 月 12 日 09:30–12:00 和 14:00–17:00 在创客花园舞台举行。Alpha Camp 创客修行馆两天共安排 37 场活动，通票持有人现可预约。",
    },
    source: "https://www.shenzhenmakerfaire.com/",
  },
  {
    id: "devfest",
    name: { en: "Google DevFest Shenzhen 2026", zh: "Google DevFest 2026 深圳开发者嘉年华" },
    // Artwork from the organizer's registration page at https://www.huodongxing.com/event/8879798083400
    image: { cover: "/maker-events/devfest.webp", thumbnail: "/maker-events/devfest-thumbnail.webp" },
    dates: [{ start: "2026-12-13" }],
    hours: "08:00–18:00",
    venue: {
      en: "Fuzi International Conference Center, 11F, Pengrunda Plaza West Tower, 3368 Haibin Road, Nanshan",
      zh: "南山区粤海街道海滨路 3368 号鹏润达广场西座 11 楼夫子国际会议中心",
    },
    mapQuery: "鹏润达广场西座",
    coordinates: [22.521360, 113.936280], // OpenStreetMap way 737426474
    description: {
      en: "Join a morning keynote and afternoon tracks on AI agents, web AI, Android, and cloud tools. The program includes six hands-on workshops. Talks are in Mandarin.",
      zh: "上午有主会场主题演讲，下午设 AI 智能体、Web AI、Android 和出海云技术四个专场，并有六场实操工作坊。演讲使用普通话。",
    },
    source: "https://www.huodongxing.com/event/8879798083400",
  },
  {
    id: "seeed-hitour",
    name: { en: "Seeed HiTour Robotics Factory Tour", zh: "Seeed HiTour 机器人工厂参访" },
    image: { cover: "/maker-events/seeed-hitour.webp", thumbnail: "/maker-events/seeed-hitour-thumbnail.webp" },
    dates: [{ start: "2026-12-14" }],
    hours: "08:30–17:00",
    venue: { en: "Shenzhen · meeting point sent to confirmed attendees", zh: "深圳 · 集合地点另行通知确认参加者" },
    description: {
      en: "Visit the RPS machining factory, Seeed’s circuit board assembly center and Seeed Studio headquarters. Morning check-in opens at 08:00. Apply for a free place for the full day, morning (08:30–12:30), or afternoon (14:30–17:00). Full-day applicants have priority.",
      zh: "参观 RPS 机械加工厂、Seeed 电路板组装中心及 Seeed Studio 总部。上午场 08:00 开始签到。可免费申请全天、上午场（08:30–12:30）或下午场（14:30–17:00），全天参加者优先。",
    },
    source: "https://www.seeedstudio.com/blog/2026/11/25/seeed-fusion-hitour-explore-the-robotics-manufacturing/",
  },
  {
    id: "pulse-open",
    name: { en: "PULSE OPEN", zh: "PULSE OPEN AI 硬件公众日" },
    image: { cover: "/maker-events/pulse-open.webp", thumbnail: "/maker-events/pulse-open-thumbnail.webp" },
    dates: [{ start: "2026-12-15" }],
    hours: "10:00–21:00",
    venue: {
      en: "BASE Digital Art Center, DL307, Level 3, Zone D, Shenzhen Bay MixC, 1218 Haide 1st Road, Nanshan",
      zh: "南山区海德一道 1218 号深圳湾万象城 D 区 3 层 DL307，BASE 数字艺术中心",
    },
    mapQuery: "深圳湾万象城 BASE数字艺术中心",
    coordinates: [22.520203, 113.936004], // Shenzhen Bay MixC Zone D
    description: {
      en: "Try consumer AI devices at the demo tables and meet the teams behind them. The Dec 15 Public ticket is ¥149.",
      zh: "在展台上手体验消费级 AI 设备，和产品团队聊聊。12 月 15 日公众日门票为 149 元。",
    },
    source: "https://pulseshenzhen.com/",
  },
];

export function upcomingMakerDays(today: string): MakerDay[] {
  const days = new Map<string, MakerOccurrence[]>();

  for (const { dates, ...event } of makerEvents) {
    for (const date of dates) {
      if ((date.end ?? date.start) < today) continue;
      // An ongoing fair belongs under today's heading and keeps its original date range.
      const day = date.start < today ? today : date.start;
      const occurrence = { ...event, ...date };
      const entries = days.get(day);
      if (entries) entries.push(occurrence);
      else days.set(day, [occurrence]);
    }
  }

  return [...days]
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([day, entries]) => ({
      day,
      events: entries.sort((a, b) => a.start.localeCompare(b.start) || (a.hours ?? "").localeCompare(b.hours ?? "")),
    }));
}
