import type { Language } from "../../../lib/events/types";

type LocalizedText = Record<Language, string>;
type DateRange = { start: string; end?: string };

type MakerEvent = {
  id: string;
  name: LocalizedText;
  dates: readonly DateRange[];
  hours?: string;
  venue: LocalizedText;
  mapQuery?: string;
  description: LocalizedText;
  source: string;
};

export type MakerOccurrence = Omit<MakerEvent, "dates"> & DateRange;
export type MakerDay = { day: string; events: MakerOccurrence[] };

const events: readonly MakerEvent[] = [
  {
    id: "dmp-expo",
    name: { en: "DMP Greater Bay Area Industrial Expo", zh: "DMP 大湾区工业博览会" },
    dates: [{ start: "2026-12-03", end: "2026-12-06" }],
    venue: { en: "Shenzhen World Exhibition & Convention Center, 1 Zhancheng Rd, Bao’an", zh: "深圳国际会展中心（宝安区展城路 1 号）" },
    mapQuery: "深圳国际会展中心（宝安）",
    description: {
      en: "See industrial automation, machining, and 3D printing. Go Thursday morning, Dec 3, to leave Dec 4–5 free for Claw Hack. Thu–Sat 09:30–17:00, Sun 09:30–14:00. Free for trade visitors. Passports are accepted at badge pickup. Online passport support is unconfirmed.",
      zh: "逛工业自动化、机械加工和 3D 打印展区。建议 12 月 3 日周四上午去，把 4 至 5 日留给 Claw Hack。周四至周六 09:30–17:00，周日 09:30–14:00。专业观众免费。现场可凭护照领证，网上登记是否接受护照待确认。",
    },
    source: "https://dmpsz.com/qa",
  },
  {
    id: "szdiy",
    name: { en: "SZDIY Open Meetup", zh: "深圳DIY 开放聚会" },
    dates: [{ start: "2026-12-03" }, { start: "2026-12-10" }, { start: "2026-12-17" }],
    hours: "19:00–22:00",
    venue: { en: "HKUST Shenzhen IER Building, Room 314-E", zh: "香港科技大学产学研大楼 314-E 室" },
    mapQuery: "香港科技大学深圳产学研大楼",
    description: {
      en: "Bring a project or come hear what Shenzhen’s open hardware and software community is building. The Thursday meetup is free and open to drop-ins.",
      zh: "带上自己的项目，或来听听深圳的开源软硬件爱好者最近在做什么。周四聚会免费，可直接到场。",
    },
    source: "https://szdiy.org/index",
  },
  {
    id: "kickstarter",
    name: { en: "Kickstarter China Creators Summit", zh: "Kickstarter 中国创造者年会" },
    dates: [{ start: "2026-12-05" }],
    hours: "14:30–17:30",
    venue: { en: "Shenzhen · venue shared with approved attendees", zh: "深圳 · 审核通过后获取地址" },
    description: {
      en: "Meet creators who launch products through crowdfunding and try some of their projects. Apply for a free spot by Dec 2 at 23:00.",
      zh: "认识通过众筹发布产品的创造者，现场体验他们的项目。免费名额需审核，请在 12 月 2 日 23:00 前申请。",
    },
    source: "https://www.huodongxing.com/event/3886971285111",
  },
  {
    id: "qualcomm-robotics",
    name: { en: "Qualcomm Robotics Developer Conference", zh: "高通具身智能与机器人开发者大会" },
    dates: [{ start: "2026-12-08" }],
    hours: "09:00–18:00",
    venue: { en: "Bolin Ballroom, 3F, Sheraton Shenzhen Nanshan, 4088 Liuxian Blvd", zh: "深圳博林天瑞喜来登酒店 3 楼博林宴会厅（南山区留仙大道 4088 号）" },
    mapQuery: "深圳博林天瑞喜来登酒店",
    description: {
      en: "Top pick for robotics developers. Explore Qualcomm’s SDKs and development tools, with more than 90 demos announced. Apply to attend. Price, seat availability, and session language are unconfirmed.",
      zh: "机器人开发者的首选。大会将展示高通 SDK 和开发工具，并已公布 90 多项演示。需申请报名，费用、剩余名额和会议语言待确认。",
    },
    source: "https://events.waytoagi.com/events/e_5b4351dc80",
  },
  {
    id: "maker-faire",
    name: { en: "Maker Faire Shenzhen", zh: "深圳创客嘉年华" },
    dates: [{ start: "2026-12-12", end: "2026-12-13" }],
    venue: { en: "Vanke Cloud Design Commune, Nanshan", zh: "南山区万科云设计公社" },
    mapQuery: "万科云设计公社",
    description: {
      en: "Browse robots and open hardware on the show floor, then meet the people who built them. Alpha Camp workshops require a separate pass.",
      zh: "逛展看看机器人和开源硬件，也可以和创客们当面聊聊。Alpha Camp 工作坊需另购通票。",
    },
    source: "https://www.shenzhenmakerfaire.com/",
  },
  {
    id: "devfest",
    name: { en: "GDG DevFest Shenzhen", zh: "深圳谷歌开发者嘉年华" },
    dates: [{ start: "2026-12-13" }],
    hours: "09:30–17:30",
    venue: { en: "Fuzi Conference Center, Pengrunda Plaza West Tower, 11F", zh: "鹏润达广场西座 11 楼夫子国际会议中心" },
    mapQuery: "鹏润达广场西座",
    description: {
      en: "Join talks and workshops on AI, cloud tools, and app development. Talks are in Mandarin and admission requires a paid ticket.",
      zh: "参加 AI、云工具和应用开发主题的演讲与工作坊。演讲使用普通话，入场需购票。",
    },
    source: "https://gdg.community.dev/events/details/google-gdg-shenzhen-presents-greater-bay-developers-building-whats-next/",
  },
  {
    id: "seeed-hitour",
    name: { en: "Seeed HiTour Robotics Factory Tour", zh: "Seeed HiTour 机器人工厂参访" },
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
    dates: [{ start: "2026-12-15" }],
    hours: "10:00–21:00",
    venue: { en: "BASE Digital Art Center, Shenzhen Bay MixC, DL307", zh: "深圳湾万象城 D 区 3 层 DL307 BASE 数字艺术中心" },
    mapQuery: "深圳湾万象城 BASE数字艺术中心",
    description: {
      en: "Try consumer AI devices at the demo tables and meet the teams behind them. Look for the Public ticket for Dec 15.",
      zh: "在展台上手体验消费级 AI 设备，和产品团队聊聊。购票时选择 12 月 15 日公众日门票。",
    },
    source: "https://pulseshenzhen.com/",
  },
];

export function upcomingMakerDays(today: string): MakerDay[] {
  const days = new Map<string, MakerOccurrence[]>();

  for (const { dates, ...event } of events) {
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
