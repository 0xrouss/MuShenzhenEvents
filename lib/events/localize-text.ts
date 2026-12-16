import type { OriginalListingText } from "./listing-text";
import type { Language, LocalizedText } from "./types";

export type ArchivedListingText = {
  original: OriginalListingText;
  titles: LocalizedText;
  descriptions: LocalizedText;
  translated: Language[];
  thumbnailUrl?: string;
};

export type EventTextArchive = Record<string, ArchivedListingText>;

const han = /\p{Script=Han}/u;
const latin = /\p{Script=Latin}/u;
const slashSeparator = /\s+[/／]\s+/u;
const translationSeparator = /\s+[/／]\s+|\s*[|｜]\s*/u;

const chineseTitles: Record<string, string> = {
  "1st muShenzhen Community Call - 10AM China Time ☀️": "muShenzhen 第一次社区线上交流会 · 上午 10 点",
  "1st muShenzhen Community Call - 10PM China Time 🌙": "muShenzhen 第一次社区线上交流会 · 晚上 10 点",
  "2nd muShenzhen Community Call-The Garage 🔧": "muShenzhen 第二次社区线上交流会 · Garage 专场",
  "3rd muShenzhen Community Call - Human Flourishing 10AM": "muShenzhen 第三次社区线上交流会 · 人类繁荣专场 · 上午 10 点",
  "3rd muShenzhen Community Call - Human Flourishing 10PM": "muShenzhen 第三次社区线上交流会 · 人类繁荣专场 · 晚上 10 点",
  "#4 muShenzhen Community Call - ShenZhen Life AMA": "muShenzhen 第四次社区线上交流会 · 深圳生活问答",
  "muShenzhen x DevCon 8 Community Call Mumbai → Shenzhen": "muShenzhen × DevCon 8 社区线上交流会：从孟买到深圳",
  "muShenzhen Community Call": "muShenzhen 社区线上交流会",
  "LAST muShenzhen Community Call": "muShenzhen 最后一场社区线上交流会",
  "muShenzhen🇨🇳 Join the maker city for 20 days in Shenzhen, China": "加入 muShenzhen，在深圳共创 20 天",
  "muShenzhen Merch": "muShenzhen 周边",
  "muShenzhen Movement & Future Mobility · Across Three Theme Weeks": "muShenzhen 运动与未来出行 · 贯穿三个主题周",
  "muShenzhen Robotics Week is Coming soon": "muShenzhen 机器人周即将开启",
  "muShenzhen Robotics Week": "muShenzhen 硬件与机器人周",
  "Litchee Lab Paid Workshop": "南荔工坊付费工作坊",
  "BeyondTheScenes x muShenzhen Hardware Playground": "BeyondTheScenes × muShenzhen 硬件游乐场",
  "Dance Jam": "Dance Jam 自由舞会",
  "Intro to designing PCBs with EDA-tools and AI": "PCB 设计入门：EDA 工具与 AI",
  "Tech on, life on": "Tech On, Life On · 消费科技论坛",
  "AI Assurance · Workshop & Panel": "AI 保障 · 工作坊与圆桌讨论",
  "Garage Founder Story 1": "Garage 创始人故事（一）",
  "Garage Founder Story 2": "Garage 创始人故事（二）",
  "muShenzhen Biotech Week is Coming soon": "muShenzhen 生物科技周即将开启",
  "muShenzhen Biotech Week": "muShenzhen 生命科技周",
  "muShenzhen AI Week is Coming soon": "muShenzhen 人工智能周即将开启",
  "muShenzhen AI Week": "muShenzhen 人工智能周",
  "Inside the Shenzhen Robotics Ecosystem: Meet the Makers": "走进深圳机器人生态：与创客面对面",
  "Physical AI Basics Workshop": "物理 AI 入门工作坊",
  "Build Your First PCB Board Prototype: Soldering & Assembly Workshop": "制作你的第一块 PCB 原型 · 焊接与组装工作坊",
  "Ralphthon DayDream 🍺 FREE beer + up to $8K Dream-1 credits @muShenzhen": "muShenzhen · Ralphthon DayDream 🍺 免费啤酒及最高 8,000 美元 Dream-1 使用额度",
  "Ralphthon DayDream ☕ FREE coffee + up to $8K Dream-1 credits @muShenzhen": "muShenzhen · Ralphthon DayDream ☕ 免费咖啡及最高 8,000 美元 Dream-1 使用额度",
  "Ralphthon Jam 🍺 FREE beer · 3-min demos · win Even Realities G2+R1": "Ralphthon Jam 🍺 免费啤酒 · 3 分钟项目演示 · 赢取 Even Realities G2 + R1",
  "Ralphthon Jam 🎙️ · 3-min demos · win Even Realities G2": "Ralphthon Jam 🎙️ · 3 分钟项目演示 · 赢取 Even Realities G2",
  "AAIF Shenzhen x muShenzhen Meetup #2 & AAIF 1st 🎂": "AAIF 深圳 × muShenzhen 第 2 次聚会暨 AAIF 一周年 🎂",
  "Freedom Hour": "自由时光",
  "Fountain Workshop": "Fountain 工作坊",
  "MAKERS BY DAY, RAVERS BY NIGHT 🪩": "白天做创客，晚上去蹦迪 🪩",
  "Functional Age Test": "功能年龄测试",
  "Founders Breakfast Shenzhen #001 × muShenzhen: The Age of Wearable Agent": "创早深圳第 1 期 × muShenzhen：可穿戴智能体时代",
  "Founders Breakfast Shenzhen #002 × muShenzhen (Guest Speaker TBA)": "创早深圳第 2 期 × muShenzhen（主讲嘉宾待公布）",
  "Founders Breakfast Shenzhen #002 × muShenzhen: Hunger Forgets: What It Takes to Build an AI That Remembers You": "创早深圳第 2 期 × muShenzhen：饥饿会淡忘，怎样让 AI 记住你？",
  "Founders Breakfast Morning Coffee Mixer × muShenzhen (Weekend Drop-In)": "创早深圳 · 晨间咖啡社交局（周末场）",
  "Founders Breakfast Morning Coffee Mixer × muShenzhen (AI Week Final)": "创早深圳 · 晨间咖啡社交局（人工智能周收官场）",
  "Inno100 Store Visit & Sunset Walk": "Inno100 门店探访与日落散步",
  "OneRobotics Robotic Arms Workshop": "OneRobotics 机械臂工作坊",
  "OneRobotics Practical Robotic Arms Workshop": "OneRobotics 机械臂实操工作坊",
  "Discover, Create & Celebrate: A Journey into Chinese Culture": "探索、创作与庆祝 · 中国文化体验工作坊",
  "Mu at PLAY X · Debí Tirar Más Fotos": "Mu 相约 PLAY X · Debí Tirar Más Fotos 主题派对",
  "LinkLoud Roundtable": "LinkLoud 圆桌交流",
  "Maker Faire Shenzhen Alpha Camp Pop-Up at muShenzhen": "深圳创客嘉年华 Alpha Camp 创客修行馆快闪 · muShenzhen",
  "MAKERS BY DAY, RAVERS BY NIGHT, SPA-MAXXED 'TIL MORNING": "白天做创客，晚上去蹦迪 · Tenz Spa 深夜场",
  "Huaqiangbei Deals #1": "华强北淘货 · 第 1 场",
  "West Coast Swing: Connect, Play & Express Yourself": "西海岸摇摆舞：互动、即兴与表达",
  "Hardware as Code: Design and implementation of Cyanotype": "硬件即代码：Cyanotype 的设计与实现",
  "Special presentation by Daosheng Synbiology: Synthetic Biology Indigo Bodhi Bead Blue Dye Workshop": "Daosheng Synbiology 特别呈现：合成生物靛蓝菩提子染色工作坊",
  "☯️ TAIJIQUAN & DAQIANG — The Martial Arts Experience": "☯️ 太极拳与大枪武艺 · 武术体验之晨",
  "Embodied AI DIY Kits Popup": "具身智能 DIY 套件快闪摊位",
  "MicroDuck Electronics — What Else Can We Build?": "MicroDuck 电子零件还能做什么？",
  "Introduce your AI-related work! Intelligence Week Road show!": "智能周项目路演 · 来介绍你的 AI 作品！",
  "SHEKOU GEOGRAPHIC CYCLING": "蛇口人文地理骑行",
  "Western GTM Roast: From Shenzhen to the West, Selling Physical AI & Robotics": "欧美市场现场诊断：深圳的具身智能与机器人产品如何出海",
  "Music Jam - Being a Music star in one hour": "Music Jam · 一小时成为音乐之星",
  "Embedded-Debug / Board-Bringup Tools and Tips": "嵌入式开发与新板调试工具及技巧",
  "Inside a DIY MicroDuck — Wiring Guide": "拆开 DIY MicroDuck · 机器人内部走线指南",
  "Testing Full-Body Zeroing Jigs for a DIY MicroDuck": "DIY MicroDuck 全身关节归零夹具测试",
  "How Do Mini Robots Celebrate Christmas in Shenzhen?": "迷你机器人在深圳怎么过圣诞节？",
  "Human Flourishing: A Private Cultural Tour": "人文与创造力 · 玛丝菲尔总部私人文化之旅",
  "Thursday Tea, Friday Wee": "周四品茶，周五畅快",
  "Martial Stew: Meeting Chinese Sword and Spear Across Dynasties @ MuShenzhen": "武术乱炖 · 与历代中国剑枪相遇",
  "IOSF × INNO100 Afterparty": "IOSF × INNO100 交流派对",
};

const titleSelections: Record<string, LocalizedText> = {
  "Bachata Lesson & dancing in Futian -": {
    en: "Bachata Lesson & Dancing in Futian",
    zh: "福田巴恰塔舞入门课与舞会",
  },
  "Human–AI Collaboration · When AI Agents Become Clinical Scientists / 人机协作·当AI Agent成为临床科学家": {
    en: "Human–AI Collaboration · When AI Agents Become Clinical Scientists",
    zh: "人机协作 · 当 AI Agent 成为临床科学家",
  },
  "[Registration closed] (extra fee) Pony.ai Showroom Tour / 小马智行公司展厅参访": {
    en: "Pony.ai Showroom Tour · Extra Fee",
    zh: "小马智行公司展厅参访 · 额外付费",
  },
  "Beyond Software Delivery: The Essence and Future of FDE 超越软件交付：FDE 的本质与未来": {
    en: "Beyond Software Delivery: The Essence and Future of FDE",
    zh: "超越软件交付：FDE 的本质与未来",
  },
  "Founders Breakfast Shenzhen #003 × muShenzhen: My Start-up 4-word Formula: Focus, Perfection, Word-of-mouth, Speed": {
    en: "Founders Breakfast Shenzhen #003 × muShenzhen · My Start-up Formula: Focus, Perfection, Word of Mouth, Speed",
    zh: "创早深圳第 3 期 × muShenzhen · 创业的四个关键词：专注、极致、口碑、快",
  },
  "Came for muShenzhen. Stay for Shenzhen- Visas, Work Permits & Startup Opportunities in Nanshan 因 muShenzhen 而来，为深圳而留——南山签证、工作许可与创业机遇": {
    en: "Came for muShenzhen. Stay for Shenzhen · Visas, Work Permits & Startup Opportunities in Nanshan",
    zh: "因 muShenzhen 而来，为深圳而留 · 南山签证、工作许可与创业机遇",
  },
  "GCC × muShenzhen｜Who Gets the Grant? A Live Public-Goods Funding Experiment": {
    en: "GCC × muShenzhen · Who Gets the Grant? A Live Public-Goods Funding Experiment",
    zh: "GCC × muShenzhen · 谁能获得资助？一场公共物品资助现场实验",
  },
  "muShenzhen DAY 20｜趁这座城还在，来见一面吧！ · Last Day, Come Play!": {
    en: "muShenzhen Day 20 · Last Day, Come Play!",
    zh: "muShenzhen 第 20 天 · 趁这座城还在，来见一面吧！",
  },
  "muShenzhen Opening｜来深圳，造未来": { en: "muShenzhen Opening Ceremony", zh: "muShenzhen 开幕仪式" },
  "Claw Hack Shenzhen (OpenClaw黑客松与工作坊)": { en: "Claw Hack Shenzhen · OpenClaw Hackathon & Workshop", zh: "深圳 Claw Hack · OpenClaw 黑客松与工作坊" },
  "ClawCon Shenzhen 深圳｜Main Event 龙虾嘉年华": { en: "ClawCon Shenzhen · Main Event", zh: "ClawCon 深圳 · 龙虾嘉年华" },
  "ClawCon Shenzhen 深圳｜Main Event 龙虾嘉年华（带上你的龙虾！Bring your OpenClaw！）": {
    en: "ClawCon Shenzhen · Main Event (Bring Your OpenClaw!)",
    zh: "ClawCon 深圳 · 龙虾嘉年华（带上你的龙虾！）",
  },
  "🦞 ClawCon Shenzhen 深圳｜Main Event 龙虾嘉年华 + Afterparty（带上你的龙虾！Bring your OpenClaw！） 🦞": {
    en: "ClawCon Shenzhen · Main Event + Afterparty (Bring Your OpenClaw!)",
    zh: "ClawCon 深圳 · 龙虾嘉年华与会后派对（带上你的龙虾！）",
  },
  "Friday Afternoon Tennis Hour | 周五网球 | 华侨城网球": {
    en: "Friday Afternoon Tennis in OCT",
    zh: "周五下午网球 · 华侨城",
  },
  "getting paying users & going viral : a crash course": {
    en: "Getting Paying Users & Going Viral",
    zh: "创业营销速成：找到付费用户，扩大传播",
  },
  "「额外付费extra fee ¥255」Home dinner with a Shenzhen family去深圳本地人家吃顿家常饭": {
    en: "Home Dinner with a Shenzhen Family · Extra Fee ¥255",
    zh: "去深圳本地人家吃顿家常饭 · 额外付费 255 元",
  },
  "「额外付费extra fee」Generative Movements: Contact Improvisation Dance Jam": {
    en: "Generative Movements: Contact Improvisation Dance Jam · Extra Fee",
    zh: "生成式动作：接触即兴舞会 · 额外付费",
  },
  "太极 × 武术: 从太极图开始的功法 Taichi x Martial Arts: from reading the Tai Chi diagram to Kung Fu": {
    en: "Tai Chi × Martial Arts: From the Tai Chi Diagram to Kung Fu",
    zh: "太极 × 武术：从太极图开始的功法",
  },
  "Seeed Studio Production Line Tour / Seeed Studio 生产线参访 · 12-05 13:30–15:00": {
    en: "Seeed Studio Production Line Tour",
    zh: "Seeed Studio 生产线参访",
  },
  "[full capacity]DOBOT Robotics Showroom Tour · Shenzhen / 深圳·越疆机器人展厅参访": {
    en: "DOBOT Robotics Showroom Tour · Shenzhen",
    zh: "深圳 · 越疆机器人展厅参访",
  },
  "Thurs Dec 2 Open-Office: Electronics-PCBA-Dev Consult / Brainstorm with Paul Kos": {
    en: "Electronics and PCB Assembly Office Hours with Paul Kos",
    zh: "电子与 PCB 组装答疑交流 · Paul Kos",
  },
  "DIY Meetup at Hong Kong University of Science and Technology": {
    en: "SZDIY Meetup at HKUST Shenzhen",
    zh: "深圳 DIY 聚会 · 港科大深圳产学研大楼",
  },
  "social layer office hour": { en: "Social Layer Office Hour", zh: "Social Layer 答疑交流" },
  "From Mind to Body | Hakomi Workshop /从头脑到身体｜Hakomi工作坊": {
    en: "From Mind to Body · Hakomi Workshop",
    zh: "从头脑到身体 · Hakomi 工作坊",
  },
  "From Mind to Body | Self-Awareness Workshop /从头脑到身体｜自我觉察工作坊": {
    en: "From Mind to Body · Self-Awareness Workshop",
    zh: "从头脑到身体 · 自我觉察工作坊",
  },
  "0 & 1 in Motion: Binary Breathwork（Ying and Yang）": {
    en: "0 & 1 in Motion · Binary Breathwork (Yin and Yang)",
    zh: "动起来的 0 与 1 · 阴阳呼吸工作坊",
  },
  "Build in Shenzhen, Launch Globally | The $100K Startup Challenge": {
    en: "Build in Shenzhen, Launch Globally · The $100K Startup Challenge",
    zh: "在深圳造，向全球发 · 10 万美元创业挑战",
  },
  "Wake-Up Session 晨间唤醒（Derrick & 鸡丁） / Wake-Up Session": {
    en: "Wake-Up Session with Derrick & Jiding",
    zh: "晨间唤醒（Derrick 与鸡丁）",
  },
  "FAN2026 · xTool × SUSTech School of Design | 创客参访与设计交流日 · Tour": {
    en: "FAN2026 · Maker Tour & Design Exchange with xTool and SUSTech School of Design",
    zh: "FAN2026 · xTool × 南方科技大学设计学院创客参访与设计交流日",
  },
  "[POSTPONED] Build Your First PCB Board Prototype: Soldering & Assembly Workshop": {
    en: "Build Your First PCB Board Prototype: Soldering & Assembly Workshop (Rescheduled)",
    zh: "制作你的第一块 PCB 原型 · 焊接与组装工作坊（已改期）",
  },
  "TapNow AI Short Film Creation Workshop /TapNow AI 短片创作 Workshop=": {
    en: "TapNow AI Short Film Workshop",
    zh: "TapNow AI 短片创作工作坊",
  },
  "TapNow AI Short Film Creation Workshop /TapNow AI 短片创作 Workshop": {
    en: "TapNow AI Short Film Creation Workshop",
    zh: "TapNow AI 短片创作工作坊",
  },
  "未来松 Creatorthon｜Launch 启动仪式": { en: "Creatorthon Launch", zh: "未来松 Creatorthon 启动仪式" },
  "2026具身关键词 | 2026 Keywords in Embodied AI": { en: "2026 Keywords in Embodied AI", zh: "2026 具身关键词" },
  "「Extra ¥255」Home dinner with a Shenzhen family 来深圳本地人家吃顿家常饭": {
    en: "Home Dinner with a Shenzhen Family · Extra Fee ¥255",
    zh: "来深圳本地人家吃顿家常饭 · 额外付费 255 元",
  },
  "Proof of Intelligence: AI 创新设计挑战赛 @muShenZhen": {
    en: "Proof of Intelligence: AI Ideathon at muShenzhen",
    zh: "Proof of Intelligence · muShenzhen AI 创新设计挑战赛",
  },
  "Lunch Break Reset: Save Your Neck & Shoulders/午间放松：拯救你的肩颈": {
    en: "Lunch Break Reset: Save Your Neck & Shoulders",
    zh: "午间放松：拯救你的肩颈",
  },
  "Let’s Build with Agents · Open Agent Day / 和 Agent 一起开工": {
    en: "Let’s Build with Agents · Open Agent Day",
    zh: "和 Agent 一起开工 · 开放智能体日",
  },
  "Let’s Build with Agents · Open Agent Day / 和 Agent 一起开工-Clawhunt co-host": {
    en: "Let’s Build with Agents · Open Agent Day · Co-hosted by ClawHunt",
    zh: "和 Agent 一起开工 · 开放智能体日 · ClawHunt 联合主办",
  },
  "From Public Goods to Sovereign Computing: GCC's Exploration of Open Hardware 从公共物品到自主计算：GCC 的开源硬件探索": {
    en: "From Public Goods to Sovereign Computing: GCC’s Exploration of Open Hardware",
    zh: "从公共物品到自主计算：GCC 的开源硬件探索",
  },
  "GCC x muShenzhen｜PQ and PPQAI": {
    en: "GCC × muShenzhen · PQ and PPQAI",
    zh: "GCC × muShenzhen · PQ 与 PPQAI",
  },
  "REPPS × MU BURPEE CHALLENGE SHENZHEN EDITION ⚡": {
    en: "REPPS × MU Burpee Challenge · Shenzhen Edition ⚡",
    zh: "REPPS × MU 波比跳挑战赛 · 深圳站 ⚡",
  },
  "Aì语言 Lets visualize Aì: Connecting Corner 相亲": {
    en: "Connecting Corner · Let’s Visualize Aì · The Language of Love",
    zh: "相亲角 · 让爱具象化 · 爱的语言",
  },
  "Aì爱｜lets visualize Aì(love)-Connecting Corner Xiangqin": {
    en: "Connecting Corner · Let’s Visualize Aì (Love)",
    zh: "相亲角 · 让爱具象化 · Aì 爱",
  },
  "Aì的具象化｜lets visualize Aì - Connecting Corner Xiangqin": {
    en: "Connecting Corner · Let’s Visualize Aì",
    zh: "相亲角 · 爱的具象化",
  },
  "GCC 文化活动｜京剧练习与学习工作坊 / Peking Opera Practicing and Learning Workshop": {
    en: "GCC Cultural Workshop · Learn and Practice Peking Opera",
    zh: "GCC 文化活动 · 京剧练习与学习工作坊",
  },
  "3D Printing Workshop · Session 2 · FDM + SLA / 3D 打印入门工作坊 · 第二场": {
    en: "3D Printing Workshop · Session 2 · FDM + SLA",
    zh: "3D 打印入门工作坊 · 第二场 · FDM 与 SLA",
  },
  "Shenzhen Through Your Eyes · 你眼中的深圳 | beer provided": {
    en: "Shenzhen Through Your Eyes · Beer Provided",
    zh: "你眼中的深圳 · 提供啤酒",
  },
  "muShenzhen Vibe Jam × CYTE: Build a Game in 8 Hours / 在深圳，8 小时做个游戏": {
    en: "muShenzhen Vibe Jam × CYTE: Build a Game in 8 Hours",
    zh: "muShenzhen Vibe Jam × CYTE · 在深圳，8 小时做个游戏",
  },
  "「FDE」Demo 挺酷，周一能用吗？Cool demo. Can we use it on Monday?": {
    en: "FDE · Cool Demo. Can We Use It on Monday?",
    zh: "「FDE」Demo 挺酷，周一能用吗？",
  },
  "AI ORACLE｜手造周易 当东方古老智慧遇见 AI 与开源硬件 / AI ORACLE | Build Your Own I Ching Device Ancient Eastern Wisdom Meets AI & Open-Source Hardware": {
    en: "AI Oracle · Build Your Own I Ching Device with Open-Source Hardware",
    zh: "AI ORACLE · 手造周易：当东方古老智慧遇见 AI 与开源硬件",
  },
  "Cool Stuff That Ships | SmallWOD Open Mic · Shenzhen / 好产品，全球开箱：中外硬件创业者深圳见吗？": {
    en: "Cool Stuff That Ships · SmallWOD Open Mic Shenzhen",
    zh: "SmallWOD 深圳开放麦 · 好产品，全球开箱：中外硬件创业者深圳见吗？",
  },
  "Beyond Productivity: Personal Agents for a Better Life 超越生产力，让 Personal Agent 通向更好的生活": {
    en: "Beyond Productivity: Personal Agents for a Better Life",
    zh: "超越生产力，让 Personal Agent 通向更好的生活",
  },
  "硬件工作坊与黑客松 | 练八部金刚功，造修仙法器/Hardware Workshop & Hackathon | Practice Jin Gang Gong, Build a Cultivation Gadget": {
    en: "Hardware Workshop & Hackathon · Practice Jin Gang Gong, Build a Cultivation Gadget",
    zh: "硬件工作坊与黑客松 · 练八部金刚功，造修仙法器",
  },
  "硬件工作坊与黑客松 | 练八部金刚功，造修仙法器/Hardware Workshop & Hackathon | Practice Eight-Part Jin Gang Gong, Build a Cultivation Gadget": {
    en: "Hardware Workshop & Hackathon · Eight-Part Jin Gang Gong and Cultivation Gadgets",
    zh: "硬件工作坊与黑客松 · 练八部金刚功，造修仙法器",
  },
  "Stop Spraying Sh*t. Start Selling | Sales Story Workshop": {
    en: "Stop Spraying Sh*t. Start Selling · Sales Story Workshop",
    zh: "别再乱推销，开始做销售 · 销售故事工作坊",
  },
  "Agentic AI for Makers · AAIF 深圳聚会 / AAIF Shenzhen Meetup": {
    en: "Agentic AI for Makers · AAIF Shenzhen Meetup",
    zh: "创客的智能体 AI · AAIF 深圳聚会",
  },
  "AI 硬件手作课：亲手做一个「门外安全哨兵」/AI Hardware Craft for Total Beginners": {
    en: "AI Hardware Craft for Total Beginners",
    zh: "AI 硬件手作课：亲手做一个「门外安全哨兵」",
  },
  "Founders Breakfast Coffee Mixer × muShenzhen (Pilot · Pre-ClawCon) / 创早深圳 · 晨间咖啡社交局": {
    en: "Founders Breakfast Coffee Mixer × muShenzhen (Pilot · Pre-ClawCon)",
    zh: "创早深圳 · 晨间咖啡社交局（ClawCon 前 · 试办场）",
  },
  "Founders Breakfast Coffee Mixer × muShenzhen (Biotech Week Kickoff) / 创早深圳 · 晨间咖啡社交局": {
    en: "Founders Breakfast Coffee Mixer × muShenzhen (Biotech Week Kickoff)",
    zh: "创早深圳 · 晨间咖啡社交局（生物科技周开场）",
  },
  "创炼Founders Pitch × muShenzhen (Biotech Week) / 创早深圳": {
    en: "Founders Pitch Shenzhen × muShenzhen (Biotech Week)",
    zh: "创炼深圳 × muShenzhen（生物科技周）",
  },
  "Founders Pitch Shenzhen × muShenzhen (创炼深圳)": {
    en: "Founders Pitch Shenzhen × muShenzhen (Biotech Week)",
    zh: "创炼深圳 × muShenzhen（生物科技周）",
  },
  "AI Socratic — Shenzhen 🇨🇳 深圳 — 2026 → 2027": {
    en: "AI Socratic · Shenzhen · 2026 → 2027",
    zh: "AI Socratic · 深圳 · 2026 → 2027",
  },
  "(Alcohol-Free)Beer Yoga · Connection Lab": {
    en: "Alcohol-Free Beer Yoga · Connection Lab",
    zh: "无酒精啤酒瑜伽 · 身心连接工作坊",
  },
  "一起泡澡吗？Spa night, anyone?": {
    en: "Spa Night, Anyone?",
    zh: "一起泡澡吗？",
  },
  "SmallWOD 开放麦：Cool Stuff That Ships / SmallWOD Open Mic": {
    en: "SmallWOD Open Mic: Cool Stuff That Ships",
    zh: "SmallWOD 开放麦：Cool Stuff That Ships",
  },
  "Founders Breakfast Coffee Mixer × muShenzhen (Weekend Drop-In) / 创早深圳 · 晨间咖啡社交局": {
    en: "Founders Breakfast Coffee Mixer × muShenzhen (Weekend Drop-In)",
    zh: "创早深圳 · 晨间咖啡社交局（周末场）",
  },
  "Founders Breakfast Coffee Mixer × muShenzhen (AI Week Final) / 创早深圳 · 晨间咖啡社交局": {
    en: "Founders Breakfast Coffee Mixer × muShenzhen (AI Week Final)",
    zh: "创早深圳 · 晨间咖啡社交局（人工智能周收官场）",
  },
  "Thursday Night Bouldering | 周四夜攀｜香蕉攀岩（华侨城欢乐时光）": {
    en: "Thursday Night Bouldering · Banana Climbing",
    zh: "周四夜攀 · 香蕉攀岩",
  },
  "给 AGI 装个暂停键: Verifying AI Safety Commitments": { en: "Verifying AI Safety Commitments", zh: "给 AGI 装个暂停键：核验 AI 安全承诺" },
  "给AGI造个暂停键: Create a Stop Button for AGI": { en: "Create a Stop Button for AGI", zh: "给 AGI 造个暂停键" },
  "[Close registration]江门 · 华秋电子工厂参访 / Huaqiu Electronics Factory Tour · Jiangmen": {
    en: "Huaqiu Electronics Factory Tour · Jiangmen",
    zh: "江门 · 华秋电子工厂参访",
  },
  "[Full Capacity, close registration]Seeed Studio 生产线参访 / Seeed Studio Production Line Tour": {
    en: "Seeed Studio Production Line Tour",
    zh: "Seeed Studio 生产线参访",
  },
  "太空科技与 AI 新药创制 · 陈宇综教授（深圳湾实验室 / 清华大学） / Space Tech & AI Drug Discovery · Prof. Yuzong Chen (SZBL / Tsinghua)": {
    en: "Space Tech & AI Drug Discovery · Prof. Yuzong Chen (SZBL / Tsinghua)",
    zh: "太空科技与 AI 新药创制 · 陈宇综教授（深圳湾实验室 / 清华大学）",
  },
};

const c2ExhibitionHall = {
  en: "C2 Exhibition Hall, OCT-LOFT North, Nanshan District, Shenzhen",
  zh: "深圳市南山区华侨城创意文化园北区 C2 展厅",
};
const c2SocialLounge = {
  en: "Social Lounge, C2 Exhibition Hall, OCT-LOFT North, Shenzhen",
  zh: "深圳市南山区华侨城创意文化园北区 C2 展厅 · 交流区",
};
const c2LoftRoomC = {
  en: "Room C, C2 Loft, OCT-LOFT North, Shenzhen",
  zh: "深圳市南山区华侨城创意文化园北区 C2 展厅 · C 室",
};
const paxini = {
  en: "PaXini, Qiancheng Center (Bao’an Daqianli), Xinhu Road and Haicheng Road, Bao’an District, Shenzhen",
  zh: "帕西尼 · 深圳市宝安区新湖路与海城路交汇处，前城中心（宝安大仟里）",
};

const locationSelections: Record<string, LocalizedText> = {
  "TBA": { en: "Venue to be announced", zh: "地点待公布" },
  "Vine Cafe Bistro藤蔓花园餐吧": {
    en: "Vine Cafe Bistro, Unit 154, Shopping Park North, Futian (beside Shopping Park Metro Exit B)",
    zh: "藤蔓花园餐吧 · 深圳市福田区城建购物公园北园 154 号（购物公园地铁站 B 口旁）",
  },
  "Online": { en: "Online", zh: "线上" },
  "SOGOOD 玩物壮志基地，深圳市南山区龙珠四路金谷创业园E栋101": {
    en: "SOGOOD Base, Room 101, Building E, Jingu Entrepreneurship Park, Longzhu 4th Road, Nanshan District, Shenzhen",
    zh: "SOGOOD 玩物壮志基地，深圳市南山区龙珠四路金谷创业园 E 栋 101",
  },
  "Oct Creative Exhibition Center, OCT Chuang Yi Zhan Shi Zhong Xin, 科技园 Nan Shan Qu, Shen Zhen Shi, Guang Dong Sheng, China, 518053": {
    en: "OCT Creative Exhibition Center, Science and Technology Park, Nanshan District, Shenzhen, Guangdong, China 518053",
    zh: "OCT 创意展示中心，广东省深圳市南山区科技园，518053",
  },
  "华侨城创意文化园, China, Guang Dong Sheng, Shen Zhen Shi, Nan Shan Qu, 创意文化园 邮政编码: 518053": {
    en: "OCT-LOFT Creative Cultural Park, Nanshan District, Shenzhen, Guangdong, China 518053",
    zh: "广东省深圳市南山区华侨城创意文化园，518053",
  },
  "华侨城创意文化园北区C2展厅": c2ExhibitionHall,
  "华侨城创意文化园北区 C2 展厅, 深圳 / C2 Exhibition Hall, North Zone, OCT-LOFT, Shenzhen": c2ExhibitionHall,
  "OCT Loft North Zone C2 Exhibition Hall, Nanshan District, Shenzhen": c2ExhibitionHall,
  "OCT Loft North Zone C2 Exhibition Hall, Nanshan District, Shenzhen (深圳南山区华侨城创意文化园北区 C2 展厅)": c2ExhibitionHall,
  "OCT-Loft Northern District C2 Exhibition Hall, Shenzhen": c2ExhibitionHall,
  "OCT-LOFT North Zone C2 Exhibition Hall (Social Lounge)": c2SocialLounge,
  "OCT-LOFT North Zone C2 Exhibition Hall (Social Lounge) / 南山区华侨城创意文化园北区 C2 展厅": c2SocialLounge,
  "Room C, C2 Loft (OCT-LOFT North Zone C2 Exhibition Hall)": c2LoftRoomC,
  "Room C, C2 Loft (OCT-LOFT North Zone C2 Exhibition Hall), Nanshan District, Shenzhen": c2LoftRoomC,
  "Area B (Small Event Space), C2 Loft (OCT-LOFT North Zone C2 Exhibition Hall)": {
    en: "B Small Event Space, C2 Loft, OCT-LOFT North, Shenzhen",
    zh: "深圳市南山区华侨城创意文化园北区 C2 展厅 · B 小剧场",
  },
  "锦绣花园2期 网球场": { en: "Tennis Court, Jinxiu Garden Phase 2", zh: "锦绣花园二期网球场" },
  "OCT-LOFT Creative Cultural Park, Shenzhen": { en: "OCT-LOFT Creative Cultural Park, Shenzhen", zh: "深圳华侨城创意文化园" },
  "muShenzhen · OCT-LOFT, Shenzhen": { en: "muShenzhen · OCT-LOFT, Shenzhen", zh: "muShenzhen · 深圳华侨城创意文化园" },
  "Shenzhen, Guangdong Province, China": { en: "Shenzhen, Guangdong, China", zh: "中国广东省深圳市" },
  "Nanshan, Shenzhen, Guangdong Province, China": { en: "Nanshan District, Shenzhen, Guangdong, China", zh: "中国广东省深圳市南山区" },
  "Litchee Lab / Litchee Lab": { en: "Litchee Lab", zh: "南荔工坊" },
  "LitcheeLab（南荔工坊 · 香山仓集）": { en: "Litchee Lab · Xiangshan Cangji", zh: "南荔工坊 · 香山仓集" },
  "muShenzhen Hub": { en: "muShenzhen Hub", zh: "muShenzhen 主会场" },
  "muShenzhen, Shenzhen": { en: "muShenzhen, Shenzhen", zh: "深圳 · muShenzhen" },
  "A Big Event Space, muShenzhen Hub / muShenzhen Hub · A 大舞台": {
    en: "A Big Event Space, muShenzhen Hub", zh: "muShenzhen 主会场 · A 大舞台",
  },
  "A 大舞台 / A Big event space · muShenzhen Hub": {
    en: "A Big Event Space, muShenzhen Hub", zh: "muShenzhen 主会场 · A 大舞台",
  },
  "A 大舞台 / A Big event space": { en: "A Big Event Space, muShenzhen Hub", zh: "muShenzhen 主会场 · A 大舞台" },
  "B Small Event Space, muShenzhen Hub / muShenzhen Hub · B 小剧场": {
    en: "B Small Event Space, muShenzhen Hub", zh: "muShenzhen 主会场 · B 小剧场",
  },
  "B 小剧场 / Small event space": { en: "B Small Event Space, muShenzhen Hub", zh: "muShenzhen 主会场 · B 小剧场" },
  "B 小剧场 / Small event space · muShenzhen Hub": {
    en: "B Small Event Space, muShenzhen Hub", zh: "muShenzhen 主会场 · B 小剧场",
  },
  "Workshop Room, muShenzhen Hub / muShenzhen Hub · 动手现场": {
    en: "Workshop Room, muShenzhen Hub", zh: "muShenzhen 主会场 · 动手现场",
  },
  "Workshop Room (C), muShenzhen Hub / muShenzhen Hub · C 动手现场": {
    en: "C Workshop Room, muShenzhen Hub", zh: "muShenzhen 主会场 · C 动手现场",
  },
  "C 动手现场 / Workshop Room · muShenzhen Hub": {
    en: "C Workshop Room, muShenzhen Hub", zh: "muShenzhen 主会场 · C 动手现场",
  },
  "C 动手现场 / Workshop Room": { en: "C Workshop Room, muShenzhen Hub", zh: "muShenzhen 主会场 · C 动手现场" },
  "D 软着陆 / Soft Room": { en: "D Soft Room, muShenzhen Hub", zh: "muShenzhen 主会场 · D 软着陆" },
  "户外广场 Outdoor Plaza": { en: "Outdoor Plaza, muShenzhen Hub", zh: "muShenzhen 主会场 · 户外广场" },
  "香蕉攀岩（华侨城欢乐时光店）": { en: "Banana Climbing, OCT PARK Happy Time", zh: "香蕉攀岩（华侨城欢乐时光店）" },
  "腾讯·前海企鹅岛 / Tencent Penguin Island": { en: "Tencent Penguin Island, Qianhai, Shenzhen", zh: "深圳前海 · 腾讯企鹅岛" },
  "KUDDO COFFEE（腾讯总部园区店）": { en: "KUDDO COFFEE, Tencent Headquarters Campus", zh: "KUDDO COFFEE（腾讯总部园区店）" },
  "深圳·Jazz Bar": { en: "Jazz Bar, Shenzhen", zh: "深圳 · 爵士酒吧" },
  "江门·华秋电子": { en: "Huaqiu Electronics, Jiangmen", zh: "江门 · 华秋电子" },
  "深圳·Seeed Studio 生产线": { en: "Seeed Studio Production Line, Bao’an, Shenzhen", zh: "深圳宝安 · Seeed Studio 生产线" },
  "中国广东省深圳市宝安区恒丰工业城B17栋": {
    en: "Seeed Studio, Building B17, Hengfeng Industrial City, Bao’an, Shenzhen",
    zh: "深圳市宝安区恒丰工业城 B17 栋 · Seeed Studio",
  },
  "恒丰工业城B17栋": {
    en: "Seeed Studio, Building B17, Hengfeng Industrial City, 739 Zhoushi Road, Bao’an, Shenzhen",
    zh: "Seeed Studio · 深圳市宝安区洲石路 739 号恒丰工业城 B17 栋",
  },
  "宝安区航城街道鹤洲社区洲石路739号恒丰工业城": {
    en: "Seeed Studio, Hengfeng Industrial City, 739 Zhoushi Road, Hezhou, Hangcheng, Bao’an, Shenzhen",
    zh: "Seeed Studio · 深圳市宝安区航城街道鹤洲社区洲石路 739 号恒丰工业城",
  },
  "Room 101, Building 4, Honghualing Industrial Park, Nanshan, Shenzhen": {
    en: "DOBOT Showroom, Room 101, Building 4, Honghualing Industrial Park, Nanshan, Shenzhen",
    zh: "越疆机器人展厅 · 深圳市南山区红花岭工业区 4 栋 101 室",
  },
  "Hong Lok Club Farm / 惠州康乐会农场": { en: "Hong Lok Club Farm, Huizhou", zh: "惠州康乐会农场" },
  "会畅科技研发中心 / Huichang Technology R&D Center": {
    en: "Minrray Building, Huichang Technology R&D Center, Longgang, Shenzhen", zh: "深圳龙岗 · 会畅科技研发中心（明日大厦）",
  },
  "合成生物学大设施 · 光明科学城 / Synthetic Biology Research Facility · Guangming Science City": {
    en: "Shenzhen Synthetic Biology Research Infrastructure, Guangming Science City", zh: "深圳合成生物研究重大科技基础设施 · 光明科学城",
  },
  "深圳合成生物研究重大科技基础设施": {
    en: "Shenzhen Synthetic Biology Research Infrastructure, Guangming Science City", zh: "深圳合成生物研究重大科技基础设施 · 光明科学城",
  },
  "Oil油": {
    en: "OIL Club, 11A, Ground Floor, Tairan Mansion, Tairan 8th Road, Futian District, Shenzhen",
    zh: "OIL Club 油 · 深圳市福田区泰然八路泰然大厦首层 11A",
  },
  "广东省深圳市宝安区新湖路与海城路交汇处前城中心(宝安大仟里)": paxini,
  "前城中心（宝安大仟里）": paxini,
  "深圳·M5Stack / M5Stack": {
    en: "M5Stack, Area A, Expo Bay South Coast, Bao’an, Shenzhen (140 m from Shenzhen World South Metro Exit C)",
    zh: "M5Stack · 深圳市宝安区会展湾南岸广场 A 区（国展南地铁站 C 口步行 140 米）",
  },
  "深圳·智航无人机 / Zhihang Drone Company": {
    en: "Zhihang Drone Company, 5/F, Building E, Hongwei Industrial Park, 6 Liuxian 3rd Road, Bao’an, Shenzhen",
    zh: "智航无人机 · 深圳市宝安区新安街道兴东社区 70 区留仙三路 6 号鸿威工业区 E 栋 5 楼",
  },
  "xTool · 南山智城 A2 栋 7 楼": {
    en: "Meet at xTool, 7/F, Building A2, Nanshan Zhicheng, Shenzhen",
    zh: "集合地点：xTool，深圳市南山区南山智城 A2 栋 7 楼",
  },
};

function locationKey(label: string): string {
  return label.normalize("NFKC").toLowerCase().replace(/\s+/gu, " ").replace(/\s*([/|·,])\s*/gu, "$1").trim();
}

const locationsByLabel = new Map(Object.entries(locationSelections).map(([label, versions]) => [locationKey(label), versions]));

function translatedPair(value: string): { en: string; zh: string } | null {
  const slashParts = value.split(slashSeparator);
  const parts = (slashParts.length === 2 ? slashParts : value.split(translationSeparator)).map((part) => part.trim());
  if (parts.length !== 2) return null;
  const [first, second] = parts;
  if (han.test(first) && !han.test(second) && latin.test(second)) return { en: second, zh: first };
  if (han.test(second) && !han.test(first) && latin.test(first)) return { en: first, zh: second };
  return null;
}

export function splitTitle(original: string): LocalizedText {
  const title = original.replaceAll("\u200B", "").replace(/\s+/gu, " ").trim();
  if (Object.hasOwn(titleSelections, title)) return titleSelections[title];
  if (Object.hasOwn(chineseTitles, title)) return { en: title, zh: chineseTitles[title] };

  const extraFeeTitle = title.match(/^\(extra fee\)\s*(.+)$/iu)?.[1];
  if (extraFeeTitle) {
    const { en, zh } = splitTitle(extraFeeTitle);
    return { en: en ? `${en} · Extra Fee` : null, zh: zh ? `${zh} · 额外付费` : null };
  }

  const prefix = title.match(/^【([^】]+)】\s*(.+)$/u);
  if (prefix) {
    const label = translatedPair(prefix[1]);
    const body = translatedPair(prefix[2]);
    if (label && body) return { en: `${body.en} · ${label.en}`, zh: `${body.zh} · ${label.zh}` };
  }

  const session = title.match(/^(.+)\s+·\s+(\d{2}-\d{2} \d{2}:\d{2}[–-]\d{2}:\d{2})$/u);
  if (session) {
    const names = translatedPair(session[1]);
    if (names) return { en: `${names.en} · ${session[2]}`, zh: `${names.zh} · ${session[2]}` };
  }

  const clauses = title.split(/\s+·\s+/u).map(translatedPair);
  if (clauses.length > 1 && clauses.every((clause) => clause !== null)) {
    return { en: clauses.map(({ en }) => en).join(" · "), zh: clauses.map(({ zh }) => zh).join(" · ") };
  }

  return translatedPair(title) ?? (han.test(title) ? { en: null, zh: title } : { en: title || null, zh: null });
}

export function localizeLocation(original: string | null): LocalizedText {
  const label = original?.trim();
  if (!label) return { en: null, zh: null };

  const known = locationsByLabel.get(locationKey(label));
  if (known) return known;

  const parts = label.split(translationSeparator).map((part) => part.trim());
  const name = parts.length === 2 && locationKey(parts[0]) === locationKey(parts[1]) ? parts[0] : label;
  return translatedPair(name) ?? (han.test(name) ? { en: null, zh: name } : { en: name, zh: null });
}

function languageOf(value: string): Language | null {
  const text = value.replace(/!\[[^\]]*\]\([^)]*\)/g, "")
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/https?:\/\/[^\s)]+/g, "");
  const chineseLetters = (text.match(/\p{Script=Han}/gu) ?? []).length;
  const englishWords = (text.match(/\p{Script=Latin}+/gu) ?? []).length;
  if (!chineseLetters && !englishWords) return null;
  return chineseLetters >= englishWords ? "zh" : "en";
}

function descriptionBody(original: string | null): string {
  return (original ?? "").replace(/[\u200B\uFEFF]/gu, "").replace(/\r\n/g, "\n").trim()
    .replace(/^【\*\*Refund deadline:\*\*[^\n]*】\n+【\*\*退票提醒：[^\n]*】(?:\n+|$)/u, "");
}

export function splitDescription(original: string | null): LocalizedText {
  const text = descriptionBody(original);
  if (!text) return { en: null, zh: null };

  const languageSections = text.split(/^[ \t]*English[ \t]*$/m).map((section) => section.trim());
  if (languageSections.length === 2 && languageOf(languageSections[0]) === "zh" && languageOf(languageSections[1]) === "en") {
    return { zh: languageSections[0], en: languageSections[1] };
  }

  const sections = text.split(/^[ \t]*(?:-{3,}|\*{3,})[ \t]*$/m).map((section) => section.trim());
  if (sections.length === 2) {
    const languages = sections.map(languageOf);
    // A divider between two consistently different languages preserves each section's formatting.
    if (languages[0] && languages[1] && languages[0] !== languages[1] && sections.every((section, index) => {
      const prose = section.split("\n").map(languageOf).filter((language) => language !== null);
      return prose.every((language) => language === languages[index]);
    })) {
      return languages[0] === "en" ? { en: sections[0], zh: sections[1] } : { en: sections[1], zh: sections[0] };
    }
  }

  const lines: Record<Language, string[]> = { en: [], zh: [] };
  let activeLanguage: Language = languageOf(text) ?? "en";
  for (const line of text.split("\n")) {
    if (!line.trim()) {
      lines.en.push("");
      lines.zh.push("");
      continue;
    }

    const prefix = line.match(/^(\s*(?:(?:#{1,6}|[-*+])\s+)?)(.*)$/u);
    const pair = prefix && !/[\[\]<>]/u.test(prefix[2]) ? translatedPair(prefix[2]) : null;
    if (pair && prefix) {
      lines.en.push(prefix[1] + pair.en);
      lines.zh.push(prefix[1] + pair.zh);
      continue;
    }

    activeLanguage = languageOf(line) ?? activeLanguage;
    lines[activeLanguage].push(line);
  }

  return {
    en: lines.en.join("\n").replace(/\n{3,}/g, "\n\n").trim() || null,
    zh: lines.zh.join("\n").replace(/\n{3,}/g, "\n\n").trim() || null,
  };
}

export function localizeListingText(original: OriginalListingText, previous?: ArchivedListingText): ArchivedListingText {
  const body = descriptionBody(original.description);
  const sameDescription = previous && descriptionBody(previous.original.description) === body
    && (body || previous.original.title === original.title);
  const thumbnailUrl = previous?.original.imageUrl === original.imageUrl ? previous?.thumbnailUrl : undefined;
  const registrationClosed = original.registrationClosed ?? previous?.original.registrationClosed;
  return {
    original: registrationClosed === undefined ? original : { ...original, registrationClosed },
    titles: splitTitle(original.title),
    descriptions: sameDescription ? previous.descriptions : splitDescription(original.description),
    translated: sameDescription ? previous.translated : [],
    ...(thumbnailUrl && { thumbnailUrl }),
  };
}
