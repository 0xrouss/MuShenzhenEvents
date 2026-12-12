import type { VisitInformation } from "../visit-information";

export const makerEventDetails: Record<string, VisitInformation> = {
  "dmp-expo": {
    about: {
      en: "The four-day trade show brings together machining, industrial automation, additive manufacturing, and other factory technologies. Visitors can compare manufacturing equipment and meet suppliers.",
      zh: "这场为期四天的行业展会汇集机械加工、工业自动化、增材制造及其他工厂技术。参观者可比较制造设备并与供应商交流。",
    },
    hours: { en: "Dec 3–5, 09:30–17:00. Dec 6, 09:30–14:00. Last entry is one hour before closing.", zh: "12 月 3–5 日 09:30–17:00，12 月 6 日 09:30–14:00。闭馆前一小时停止入场。" },
    admission: { en: "Free for trade visitors with real-name registration.", zh: "专业观众实名登记后免费入场。" },
    transit: { en: "Use Lines 12 or 20 to Shenzhen World. The venue is the Bao’an exhibition center on Zhancheng Road.", zh: "乘地铁 12 或 20 号线至国展站，展馆位于宝安区展城路。" },
    tips: [
      { en: "Register through the DMP website or its WeChat mini-program. International visitors can use a passport and should bring it to collect their badge.", zh: "通过大湾区工博会官网或微信小程序登记。境外观众可用护照登记，现场领证时请带同一本护照。" },
    ],
  },
  szdiy: {
    about: {
      en: "SZDIY’s Thursday gathering is an open meet-up for people who build hardware and software. Bring a project to share, ask for help with a build, or listen to what other makers are working on.",
      zh: "深圳 DIY 的周四开放聚会面向软硬件爱好者。可以带项目来分享、就制作问题求助，或听听其他创客最近在做什么。",
    },
    admission: { en: "Free. Drop in during the meetup.", zh: "免费，聚会期间可直接到场。" },
    transit: { en: "Line 9 to Yuehaimen, Exit A. Walk about 300 metres southwest to the HKUST building and take the lift to Room 314-E.", zh: "地铁 9 号线粤海门站 A 口，向西南步行约 300 米至香港科技大学产学研大楼，前往 314-E 室。" },
    references: [
      { label: { en: "SZDIY website", zh: "深圳 DIY 官网" }, href: "https://szdiy.org/" },
    ],
  },
  kickstarter: {
    about: {
      en: "Kickstarter China’s sixth creators’ summit covers its year in crowdfunding, the retail opportunities that come after a campaign, and the role of creators in launching products. Meet founders and try some of their projects.",
      zh: "第六届 Kickstarter 中国创造者年会回顾年度众筹动态，讨论众筹结束后的零售机会和内容创作者在产品发布中的作用。现场可认识创业者并体验部分项目。",
    },
    admission: { en: "Registration has closed. Approved attendees can enter for free and receive the venue address from the organizer.", zh: "报名已截止。审核通过者可免费入场，具体地址由主办方发送。" },
    tips: [
      { en: "Check-in runs from 14:30 to 15:00. The program includes an annual recap, panel discussions, and time to meet other creators.", zh: "14:30–15:00 签到。议程包括年度回顾、圆桌讨论和创造者交流。" },
    ],
  },
  "qualcomm-robotics": {
    about: {
      en: "Qualcomm’s developer conference covers computing platforms, operating systems, AI software, and SDKs for robotics. More than 30 partners and over 90 demos feature across three zones, with sessions on perception, control, and interaction.",
      zh: "高通开发者大会介绍机器人计算平台、操作系统、AI 软件和 SDK。三大展区汇集 30 多家合作伙伴及 90 多项演示，内容涉及感知、控制和交互。",
    },
    admission: { en: "Apply through the organizer. Approved registrations include a lunch voucher and a gift listed by the organizer.", zh: "通过主办方渠道申请。主办方公告显示，报名成功可领取午餐券及礼品。" },
    tips: [
      { en: "The program includes the awards for the Qualcomm Embodied AI and Robotics Competition. Go to the Bolin Ballroom on the third floor of the Sheraton.", zh: "议程包括高通具身智能与机器人大赛颁奖。会场在喜来登酒店三楼博林宴会厅。" },
    ],
  },
  "maker-faire": {
    about: {
      en: "Meet makers at 151 booths and explore nearly 1,000 hardware projects. The Dec 12 Innovation Forum in the lecture hall area covers new tools for makers and embodied intelligence. On Dec 13, makers tell the story of a project in 15 minutes at Maker Open Mic. The weekend also includes 24 industry and hands-on workshops, from PCB badge painting to desktop CNC.",
      zh: "在 151 个展位认识创客，体验近千件硬件作品。12 月 12 日，设计公社演讲区的创新论坛聚焦创作工具与具身智能。13 日的创客开放麦上，每位创客用 15 分钟讲述项目背后的故事。周末还有 24 场产业创新及互动体验工作坊，包括 PCB 徽章彩绘和桌面 CNC 加工。",
    },
    hours: { en: "Dec 12–13, 09:00–18:00. Exhibits 10:00–17:00 and Alpha Camp 10:00–18:00 both days. Innovation Forum Dec 12, 09:00–18:00.", zh: "12 月 12–13 日 09:00–18:00。两天的创客创新展均为 10:00–17:00，Alpha Camp 创客修行馆为 10:00–18:00。创新论坛于 12 月 12 日 09:00–18:00 举行。" },
    admission: { en: "The Innovation Forum welcomes walk-ins. The ¥599 Alpha Camp two-day pass includes lunch both days and a programmable badge. Pass holders can reserve workshops now. Register separately for Industry Innovation Workshops. Five are free and the Tuya Smart workshop costs ¥66.", zh: "创新论坛可直接到场。Alpha Camp 创客修行馆两日通票售价 599 元，含两天午餐及可编程徽章，持票人现可预约工作坊。产业创新工作坊须逐场报名，其中五场免费，涂鸦智能场收费 66 元。" },
    transit: { en: "Use Line 13 to Shigu, Exit B, for the Design Commune in Xili.", zh: "可乘地铁 13 号线至石鼓站 B 口，前往西丽设计公社。" },
    tips: [
      { en: "Dec 12 in the Workshop Zone. Makera at 10:00–12:00, Arduino at 13:00–15:00, and NestWorks at 15:30–17:30.", zh: "12 月 12 日，工作坊区。Makera 10:00–12:00，Arduino 13:00–15:00，NestWorks 15:30–17:30。" },
      { en: "Dec 13 in the Workshop Zone. M5Stack at 10:00–12:00, Tuya Smart at 13:00–15:00, and Mogu Cloud at 15:30–17:30.", zh: "12 月 13 日，工作坊区。M5Stack 10:00–12:00，涂鸦智能 13:00–15:00，蘑菇云 15:30–17:30。" },
    ],
    related: ["chaihuo-makerspace", "akimbo-xili-design-commune"],
    references: [
      { label: { en: "Visitor guide and opening hours", zh: "观展指南与开放时间" }, href: "https://www.shenzhenmakerfaire.com/2026/12/10/2-days-to-go-the-ultimate-visitors-guide-is-here/" },
      { label: { en: "Innovation Forum program", zh: "创新论坛议程" }, href: "https://www.shenzhenmakerfaire.com/2026/11/19/2026-innovation-forum-theme-and-speaker-lineup-revealed-maker-renaissance-a-new-world-for-makers-in-the-age-of-embodied-intelligence/" },
      { label: { en: "Industry Innovation Workshop program", zh: "产业创新工作坊议程" }, href: "https://www.shenzhenmakerfaire.com/2026/11/30/registration-open-industry-innovation-workshops-are-here-6-workshops-164-seats-learn-to-build-your-own-ai-product-hands-on/" },
      { label: { en: "Interactive workshop times and registration", zh: "互动体验工作坊时间与报名" }, href: "https://www.shenzhenmakerfaire.com/2026/12/09/3-days-to-go-18-interactive-experience-workshops-fun-for-both-adults-and-kids-come-get-hands-on-this-weekend-and-unlock-infinite-creativity/" },
      { label: { en: "Alpha Camp schedule and reservations", zh: "Alpha Camp 议程与预约" }, href: "https://www.shenzhenmakerfaire.com/2026/12/07/5-days-to-go-book-your-spot-at-alpha-camps-35-workshops/" },
      { label: { en: "Alpha Camp pass and badge", zh: "Alpha Camp 通票与徽章" }, href: "https://www.shenzhenmakerfaire.com/2026/12/01/meet-the-alpha-camp-badge-you-can-hack/" },
    ],
  },
  devfest: {
    about: {
      en: "GDG Shenzhen’s DevFest focuses on building, securing, and scaling AI agents. The morning keynote is followed by afternoon tracks on AI agents, web AI, Android, and cloud tools for international products, plus six hands-on workshops.",
      zh: "深圳谷歌开发者社区今年以「构建、保护、扩缩：智能体时代的开发者和构建者」为主题。上午是主会场主题演讲，下午设 AI 智能体、Web AI、Android 和出海云技术四个专场，以及六场实操工作坊。",
    },
    hours: { en: "Event hours 08:00–18:00. GDG program 09:30–17:30.", zh: "活动时段 08:00–18:00，GDG 议程 09:30–17:30。" },
    admission: {
      en: "General admission is ¥69. Eligible full-time students through the master’s level can apply for a ¥39 ticket and must show valid student ID at check-in. Talks are in Mandarin.",
      zh: "参会票 69 元。全日制硕士研究生及以下在校生可申请 39 元学生票，签到时须出示有效学生证。演讲使用普通话。",
    },
    tips: [
      { en: "Use the west tower of Pengrunda Plaza. The conference center is on the 11th floor.", zh: "请从鹏润达广场西座进入，会议中心在 11 楼。" },
    ],
    references: [
      { label: { en: "GDG Shenzhen program", zh: "深圳谷歌开发者社区议程" }, href: "https://gdg.community.dev/events/details/google-gdg-shenzhen-presents-greater-bay-developers-building-whats-next/" },
    ],
  },
  "seeed-hitour": {
    about: {
      en: "See the robotics production chain during a visit to RPS for machining, Seeed’s Agile Manufacturing Center for PCB assembly and testing, and Seeed Studio headquarters for a discussion with its Fusion team.",
      zh: "沿机器人的生产链参观 RPS 机械加工厂、Seeed 敏捷制造中心的电路板组装及测试，并到矽递总部与 Fusion 团队交流。",
    },
    admission: { en: "Free with approval. Apply for the full day, morning (08:30–12:30), or afternoon (14:30–17:00). The organizer prioritizes full-day applicants.", zh: "申请通过后免费。可申请全天、上午场（08:30–12:30）或下午场（14:30–17:00），全天申请者优先。" },
    tips: [
      { en: "Morning check-in starts at 08:00. RPS comes first, with Seeed’s assembly center around 11:00, lunch and networking at 13:00, and the headquarters visit from 14:30.", zh: "上午 08:00 开始签到，先去 RPS，约 11:00 参访矽递组装中心，13:00 午餐交流，14:30 起参观总部。" },
    ],
    related: ["seeed-studio", "seeed-studio-store"],
  },
  "pulse-open": {
    about: {
      en: "PULSE OPEN is the public hands-on day at the hardware showcase. Try consumer AI devices at the demo tables, meet their teams, and see the main hall’s projection installation.",
      zh: "PULSE OPEN 是硬件展的公众体验日，可在展台试用消费级 AI 设备、与团队交流，并看主展厅的投影装置。",
    },
    admission: { en: "The Dec 15 Public ticket is ¥149. Bring your e-ticket and ID.", zh: "12 月 15 日公众日门票为 149 元。入场请携带电子门票和身份证件。" },
    transit: { en: "Use the Houhai metro connection to Shenzhen Bay MixC, then head to Zone D, Level 3, unit DL307.", zh: "从后海地铁站连通深圳湾万象城，再前往 D 区 3 层 DL307。" },
    related: ["pollyfab-mixc", "bambu-lab-mixc"],
  },
};
