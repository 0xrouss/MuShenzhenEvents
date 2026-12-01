import { withExploreCategory, type Category } from "./categories";
import { recommendations } from "./recommendations";
import type { VisitInformation } from "./visit-information";

const blendAbout = { en: "BLEND has served coffee and brunch in Shenzhen since 2016. Look for its lattes, croissants, and all-day brunch. Ask for decaf if you prefer it.", zh: "BLEND 自 2016 年起在深圳供应咖啡和早午餐。可点拿铁、可颂和全天早午餐，也可向店员询问低因咖啡。" };

export const placeDetails: Record<string, VisitInformation> = {
  "dji-flagship-store": {
    about: { en: "The multilevel showroom carries DJI drones, cameras, and accessories. The enclosed flight area gives visitors a place to try a drone with staff guidance.", zh: "多层展厅陈列大疆无人机、相机和配件，设有封闭试飞区，可请店员协助体验。" },
    address: { en: "DJI flagship at OCT Harbour, Nanshan", zh: "南山区欢乐海岸 DJI 大疆深圳旗舰店" },
    transit: { en: "Line 9 to Shenzhen Bay Park, Exit E. Allow about 5–10 minutes on foot along the waterfront.", zh: "地铁 9 号线深圳湾公园站 E 口，沿海滨步行约 5–10 分钟。" },
    admission: { en: "Free to enter. Walk in.", zh: "免费进店，可直接到访。" },
    tips: [
      { en: "Ask the staff about an English-language demo or a hands-on comparison of models.", zh: "想比较不同机型时，可请店员演示，并询问是否有英文服务。" },
    ],
    related: ["shenzhen-bay-park"],
  },
  "talent-park-meituan-drones": {
    about: { en: "Meituan delivers some food orders by drone to a pickup cabinet in Tide Square. You collect the order from the cabinet yourself.", zh: "美团会将部分外卖订单通过无人机送到潮汐广场的取餐柜，下单后需到柜前自取。" },
    address: { en: "Meituan pickup cabinet, Tide Square, Shenzhen Talent Park", zh: "深圳人才公园潮汐广场美团无人机取餐柜" },
    transit: { en: "Line 13 to Talent Park, Exit B.", zh: "地铁 13 号线人才公园站 B 口。" },
    hours: { en: "Check cabinet availability in Meituan before ordering. The guide reports evening service sometimes running until about 20:00.", zh: "下单前在美团查看取餐柜是否服务。指南记录部分晚间配送可持续至约 20:00。" },
    tips: [
      { en: "In Meituan Waimai (美团外卖), search 无人机 and set the Tide Square cabinet as your delivery address. At pickup, enter the last four digits of the phone number on the order.", zh: "打开美团外卖，搜索「无人机」，将收货地址设为潮汐广场取餐柜。到柜前输入下单手机号的后四位取餐。" },
      { en: "Check the park’s event program separately if you are also visiting for the weekend water and light displays.", zh: "若想顺便看周末水秀或灯光表演，可查看公园当期活动安排。" },
    ],
    related: ["shenzhen-talent-park", "talent-park-robot-barista", "inno100"],
  },
  "insta360-experience-store": {
    about: { en: "The Bao’an flagship, which opened in March 2026, has Insta360 action cameras and 360° cameras you can handle in person.", zh: "这家宝安旗舰店于 2026 年 3 月开业，可现场上手体验影石的运动相机和全景相机。" },
    address: { en: "Insta360 flagship, Qianhai Uniwalk, Bao’an", zh: "宝安区前海壹方城影石 Insta360 旗舰店" },
    hours: { en: "Daily, 10:00–22:00.", zh: "每日 10:00–22:00。" },
    admission: { en: "Walk-in showroom.", zh: "可直接进店体验。" },
    tips: [
      { en: "Ask a staff member to demonstrate framing and stabilization if you are comparing 360° and conventional action cameras.", zh: "比较全景相机与普通运动相机时，可请店员演示取景和防抖效果。" },
    ],
  },
  "seg-electronics-market": {
    about: { en: "SEG Plaza has eight floors of electronics vendors. Look downstairs for components and work your way up for modules, finished gadgets, accessories, and repair services.", zh: "赛格广场有八层电子商铺，低层以零部件为主，往上可找模块、成品数码设备、配件和维修服务。" },
    address: { en: "SEG Plaza, Huaqiang North Road, Futian", zh: "福田区华强北路赛格广场" },
    transit: { en: "Line 1 to Huaqiang Road or Lines 2 and 7 to Huaqiang North.", zh: "地铁 1 号线华强路站，或 2、7 号线华强北站。" },
    admission: { en: "Walk in.", zh: "可直接进场。" },
    tips: [
      { en: "Go early on a weekday for a quieter visit. Photos, part numbers, and written quantities help when asking vendors for a quote.", zh: "想避开人流可选工作日早去。询价时可出示零件照片、型号和所需数量。" },
    ],
    related: ["huaqiangbei-street", "seeed-studio-store", "troublemaker-shenzhen"],
  },
  "huaqiangbei-street": {
    about: { en: "Huaqiang North Road connects specialist electronics markets, stalls selling finished gadgets, repair counters, and wholesale suppliers.", zh: "华强北路串起多个专业电子市场，沿路可找到成品数码摊位、维修柜台和批发供应商。" },
    address: { en: "Huaqiangbei Commercial Street, west of SEG Plaza, Futian", zh: "福田区华强北商业街（赛格广场西侧）" },
    transit: { en: "Start at Huaqiang Road on Line 1 or Huaqiang North on Lines 2 and 7.", zh: "可从地铁 1 号线华强路站或 2、7 号线华强北站开始逛。" },
    admission: { en: "Free public street.", zh: "公共街区，免费开放。" },
    tips: [
      { en: "Walk the street and compare a few stalls before buying. SEG Plaza is a good starting point for components.", zh: "买东西前可以先走一遍商业街，多问几家。找电子元件可先逛赛格广场。" },
    ],
    related: ["seg-electronics-market", "jd-electronics-city-huaqiangbei", "gangxia-north-station"],
  },
  "rokid-mixc": {
    about: { en: "Rokid’s walk-in counter lets you try its AI and augmented-reality glasses. Ask for a demo to see how text and overlays look through the lenses.", zh: "乐奇柜台可试戴 AI 和增强现实眼镜。可请店员演示镜片里的文字和叠加信息。" },
    address: { en: "MixC Shenzhen Bay Phase 2, Zone D, B1 atrium near Olé", zh: "南山区深圳湾万象城二期 D 区 B1 中庭，近 Olé 超市" },
    transit: { en: "Use the Houhai metro connections to Shenzhen Bay MixC, then follow signs for Zone D and B1.", zh: "从后海地铁站连通深圳湾万象城，按指示前往 D 区 B1。" },
    admission: { en: "Walk in for a demonstration.", zh: "可直接到柜台体验。" },
    related: ["pollyfab-mixc", "bambu-lab-mixc"],
  },
  "xiaomi-store-nanshan": {
    about: { en: "The Xiaomi headquarters flagship brings together the company’s electric cars, phones, wearables, and smart-home products. Staff can explain the vehicles and tell you whether test drives are available.", zh: "小米国际总部旗舰店集中展示小米汽车、手机、穿戴设备和智能家居产品。可向店员了解汽车配置及试驾安排。" },
    address: { en: "Xiaomi International Headquarters, next to Shenzhen Talent Park", zh: "南山区深圳小米大厦，小米之家国际总部店（深圳人才公园旁）" },
    transit: { en: "Line 13 to Talent Park, then walk toward Shenzhen Bay MixC and the Xiaomi headquarters.", zh: "地铁 13 号线人才公园站，步行往深圳湾万象城和深圳小米大厦方向。" },
    hours: { en: "The guide lists typical shop hours of approximately 10:00–22:00.", zh: "指南所列门店常规营业时间约 10:00–22:00。" },
    admission: { en: "Walk-in retail. Test drives depend on availability.", zh: "可直接进店，试驾视现场安排。" },
    related: ["inno100", "shenzhen-talent-park"],
    references: [
      {
        label: { en: "Xiaomi headquarters project", zh: "小米总部项目" },
        href: "https://ennead.com/zh/work/xiaomi/",
      },
    ],
  },
  "jd-electronics-city-huaqiangbei": {
    about: { en: "JD’s three-floor showroom at Qunxing Plaza covers more than 10,000 m². Browse cameras, consumer electronics, appliances, and smart-home products in one store.", zh: "京东在群星广场的展销门店占三层，面积超过一万平方米，集中展示相机、消费电子、家电和智能家居产品。" },
    address: { en: "Floors 1–3, Qunxing Plaza, near Huaqiang North Road and Hongli Road", zh: "福田区华强北路与红荔路交汇处群星广场 1–3 层" },
    transit: { en: "Lines 3 and 7 to Huaxin, Exit B.", zh: "地铁 3、7 号线华新站 B 口。" },
    hours: { en: "Listed hours are 10:00–22:00.", zh: "公布的营业时间为 10:00–22:00。" },
    admission: { en: "Walk-in retail.", zh: "可直接进店。" },
    related: ["huaqiangbei-street", "seg-electronics-market"],
  },
  "jd-mall-nanshan": {
    about: { en: "This six-floor JD MALL covers around 30,000 m². Its experience areas include digital products, gaming, appliances, and home furnishings.", zh: "这家京东 MALL 共有六层，约三万平方米，设有数码产品、游戏、家电和家居体验区。" },
    address: { en: "Haiya Plaza, 2734 Nanhai Avenue, Nanshan", zh: "南山区南海大道 2734 号海雅缤纷广场京东 MALL" },
    transit: { en: "Line 9 to Nanshan Book Mall, Exit A or B.", zh: "地铁 9 号线南山书城站 A 或 B 口。" },
    admission: { en: "Walk-in retail.", zh: "可直接进店。" },
    references: [
      {
        label: { en: "Shenzhen Nanshan opening information", zh: "南山区门店开业信息" },
        href: "https://www.szns.gov.cn/xxgk/qzfxxgkml/tpxw/content/post_12396535.html",
      },
    ],
  },
  "nio-house-futian": {
    about: { en: "The NIO showroom at UpperHills combines electric-car displays with a lounge. Ask staff about the battery-swap demonstration and the models on display that day.", zh: "深业上城蔚来中心设有电动车展区和休息空间，可向店员了解换电演示及当天展出的车型。" },
    address: { en: "NIO House, UpperHills, Futian", zh: "福田区深业上城蔚来中心" },
    transit: { en: "Use the UpperHills mall entrance. A taxi to the mall is an easier option if you want to avoid the walk from the metro.", zh: "从深业上城商场进入。如果想少走路，可打车到商场。" },
    hours: { en: "Typical mall hours are around 10:00–22:00.", zh: "商场常规营业时间约 10:00–22:00。" },
    admission: { en: "Walk-in showroom.", zh: "可直接到店参观。" },
    related: ["engineai-experience"],
  },
  "huawei-store-mixc-world": {
    about: { en: "Huawei’s MixC World store shows phones, watches, MatePad tablets, and smart cars in one showroom. Vehicle exhibits can include AITO and Luxeed.", zh: "华为万象天地旗舰店展示手机、手表、MatePad 平板和智能汽车，展车可能包括问界和智界车型。" },
    address: { en: "Huawei Flagship Store, MixC World, Nanshan", zh: "南山区华润万象天地华为旗舰店" },
    transit: { en: "Line 1 to Hi-Tech Park, Exit A for MixC World.", zh: "地铁 1 号线高新园站 A 口通往万象天地。" },
    hours: { en: "Typically 10:00–22:00 daily.", zh: "通常每日 10:00–22:00。" },
    admission: { en: "Walk-in showroom.", zh: "可直接进店体验。" },
    tips: [
      { en: "Go on a weekday if you want more time with the demonstration units. The mall is often busy on weekends.", zh: "若想有更多时间体验样机，可选工作日到访，周末商场通常较拥挤。" },
    ],
  },
  "seeed-studio-store": {
    about: { en: "Seeed’s Huaqiangbei retail counter is a place to get hands-on with open hardware. Look for Grove modules, Seeeduino boards, Wio devices, and ReSpeaker audio products.", zh: "矽递在华强北的零售柜台可上手查看开源硬件，包括 Grove 模块、Seeeduino 开发板、Wio 设备和 ReSpeaker 音频产品。" },
    address: { en: "Huaqiang Electronics World, Huaqiang Building branch, Futian", zh: "福田区华强电子世界（华强大厦店）" },
    transit: { en: "Line 1 to Huaqiang Road.", zh: "地铁 1 号线华强路站。" },
    hours: { en: "Market hours are typically about 09:30–18:30.", zh: "市场通常约 09:30–18:30 营业。" },
    tips: [
      { en: "Bring the model or part number you need. Seeed’s online catalog includes a wider range than the retail counter.", zh: "可带上所需型号或零件编号，柜台商品范围小于矽递线上目录。" },
    ],
    related: ["seg-electronics-market", "seeed-studio"],
    references: [
      {
        label: { en: "Seeed Studio catalog", zh: "矽递科技产品目录" },
        href: "https://www.seeedstudio.com/",
      },
    ],
  },
  "inno100": {
    about: { en: "This showroom at Shenzhen Bay Culture Plaza exhibits crowdfunded hardware, robots, and maker products. Visitors can try some of the devices on display.", zh: "深圳湾文化广场的这处展厅展示众筹硬件、机器人和创客产品，部分设备可现场体验。" },
    address: { en: "INNO100, Shenzhen Bay Culture Plaza, Nanshan", zh: "南山区深圳湾文化广场 INNO100 全球创新旗舰店" },
    transit: { en: "Line 13 to Talent Park, Exit B1, then about five minutes on foot.", zh: "地铁 13 号线人才公园站 B1 口，步行约 5 分钟。" },
    hours: { en: "Daily, 10:00–22:00.", zh: "每日 10:00–22:00。" },
    admission: { en: "Walk-in showroom.", zh: "可直接进店体验。" },
    related: ["xiaomi-store-nanshan", "shenzhen-talent-park"],
  },
  "bambu-lab-mixc": {
    about: { en: "Bambu Lab’s flagship runs 3D printers in the shop so you can watch objects take shape and try hands-on printing when a station is available.", zh: "拓竹旗舰店有现场运行的 3D 打印机，可看模型成形，有空位时也可上手体验打印。" },
    address: { en: "Shops BB131–133, B1, Zone B, MixC Shenzhen Bay Phase 2. Below China Resources Tower, behind the water curtain.", zh: "南山区深圳湾万象城二期 B 区 B1 层 BB131–133，中国华润大厦楼下、水幕背后。" },
    transit: { en: "Line 13 to Talent Park, Exit B1.", zh: "地铁 13 号线人才公园站 B1 口。" },
    hours: { en: "Sun–Thu 10:00–22:00. Fri–Sat 10:00–22:30.", zh: "周日至周四 10:00–22:00，周五至周六 10:00–22:30。" },
    admission: { en: "Free to enter. Ask about available hands-on sessions.", zh: "免费进店，可询问现场体验安排。" },
    related: ["pollyfab-mixc"],
    references: [
      {
        label: { en: "Bambu Lab store information", zh: "拓竹官方门店信息" },
        href: "https://bambulab.cn/zh-cn/offline-store",
      },
    ],
  },
  "pollyfab-mixc": {
    about: { en: "See what 3D printing looks like in finished consumer products, including shoes, accessories, and homeware. Bambu Lab is another stop in the same mall for seeing printers work.", zh: "这里展示用 3D 打印制成的鞋子、配饰和家居用品。同一商场里还能到拓竹看打印机运行。" },
    address: { en: "Shop DL305, Level 3, Zone D, Shenzhen Bay MixC", zh: "南山区深圳湾万象城 D 区 3 层 DL305" },
    transit: { en: "Lines 2, 11, or 13 to Houhai. Follow the mall connection or use Exit L from Line 13.", zh: "地铁 2、11、13 号线后海站，沿商场连通通道步行，从 13 号线可走 L 口。" },
    admission: { en: "Walk-in retail.", zh: "可直接进店。" },
    tips: [
      { en: "Browse finished items on display and ask staff if there is a demonstration that day.", zh: "可看店内陈列的成品，有兴趣的话可问店员当天是否有演示。" },
    ],
    related: ["bambu-lab-mixc", "rokid-mixc"],
  },
  "troublemaker-shenzhen": {
    about: { en: "TroubleMaker is a shared hardware prototyping workshop with machining, electronics benches, 3D printing, and small-batch assembly. The team also helps founders connect with manufacturing and supply-chain partners.", zh: "TroubleMaker 是共享硬件原型工作室，设有机加工、电子工作台、3D 打印和小批量组装设施，也协助创业者对接制造和供应链合作伙伴。" },
    address: { en: "Room 405, fourth floor, Black Ark, Electronic Technology Building D, Futian", zh: "福田区电子科技大厦 D 座黑方舟 4 楼 405 室" },
    transit: { en: "Line 1 to Huaqiang Road or Lines 2 and 7 to Huaqiang North. Black Ark is behind SEG Plaza.", zh: "地铁 1 号线华强路站，或 2、7 号线华强北站。黑方舟在赛格广场后方。" },
    admission: { en: "Visitors need a scheduled tour. The workshop offers members 24-hour access.", zh: "访客需预约参观，会员可全天使用工作室。" },
    tips: [
      { en: "Use the TroubleMaker visit scheduler to choose a tour and confirm the time before setting out.", zh: "出发前通过 TroubleMaker 的参观预约页面选定并确认时间。" },
    ],
    related: ["seg-electronics-market", "chaihuo-makerspace"],
    references: [
      {
        label: { en: "TroubleMaker tour scheduler", zh: "TroubleMaker 参观预约" },
        href: "https://scheduler.troublemakershenzhen.com/services/visit-troublemaker-hq-in-huaqiangbei",
      },
    ],
  },
  "chaihuo-makerspace": {
    about: { en: "This early Shenzhen makerspace brings hardware builders together around shared tools, prototyping space, and events. Chaihuo helps organize Maker Faire Shenzhen.", zh: "这是深圳较早的创客空间之一，提供共享工具、原型制作场地和创客活动，也是深圳创客嘉年华的组织方之一。" },
    address: { en: "Chaihuo Makerspace, Vanke Design Commune, Xili, Nanshan", zh: "南山区西丽万科云城设计公社柴火创客空间" },
    hours: { en: "Visitor hours are generally Mon–Fri 09:00–18:00 by arrangement. Members have 24-hour access.", zh: "访客通常在周一至周五 09:00–18:00 预约到访，会员可全天进入。" },
    admission: { en: "Arrange a tour, or look for a public event on the Chaihuo calendar.", zh: "预约参观，或在柴火活动日历查看公开活动。" },
    tips: [
      { en: "Confirm the visit time and room with the team before heading to the Design Commune.", zh: "前往设计公社前，请与团队确认到访时间和具体房间。" },
    ],
    related: ["akimbo-xili-design-commune", "seeed-studio", "troublemaker-shenzhen"],
    references: [
      {
        label: { en: "Chaihuo Makerspace", zh: "柴火创客空间" },
        href: "https://www.seeedstudio.com/chaihuo-makerspace",
      },
    ],
  },
  "powerhouse-shenzhen": {
    about: { en: "Powerhouse gives hardware founders a shared workshop and coworking base. Its team helps with engineering, prototype builds, sourcing, and manufacturing.", zh: "Powerhouse 为硬件创业团队提供共享工作室和办公空间，协助工程开发、原型制作、采购和生产。" },
    address: { en: "Room 202, Building B4, Fuhai Technology Industrial Park, Fuyong, Bao’an", zh: "宝安区福永街道福海科技工业园 B4 栋 202 室" },
    admission: { en: "Appointment required.", zh: "需预约到访。" },
    tips: [
      { en: "Use the Powerhouse spaces page to arrange a visit.", zh: "通过 Powerhouse 空间页面联系团队预约。" },
    ],
    related: ["troublemaker-shenzhen", "chaihuo-makerspace"],
    references: [
      {
        label: { en: "Powerhouse spaces", zh: "Powerhouse 空间" },
        href: "https://powerhouse.engineering/spaces",
      },
      {
        label: { en: "Powerhouse workshop address", zh: "Powerhouse 工作室地址" },
        href: "https://powerhouse.engineering/residency",
      },
    ],
  },
  "seeed-studio": {
    about: { en: "Seeed Studio works on open hardware for robotics, edge AI, and sensing. Its work with Pollen Robotics and Hugging Face is an example of its Shenzhen prototyping and manufacturing partnerships.", zh: "矽递科技研发面向机器人、边缘 AI 和传感器的开源硬件。与 Pollen Robotics 和 Hugging Face 的合作是其深圳原型开发和制造项目之一。" },
    address: { en: "Room 901, Building G3, TCL International E City, 1001 Zhongshanyuan Road, Nanshan", zh: "南山区西丽街道中山园路 1001 号 TCL 国际 E 城 G3 栋 901 室" },
    admission: { en: "Appointment required.", zh: "需预约到访。" },
    tips: [
      { en: "Message Seeed through its contact page before planning a headquarters visit. The Huaqiangbei store is the easier stop for browsing boards and sensors in person.", zh: "参访总部前可通过矽递联系页面预约。想直接逛开发板和传感器，可到华强北零售门店。" },
    ],
    related: ["seeed-studio-store", "chaihuo-makerspace"],
    references: [
      {
        label: { en: "Seeed Studio contact details", zh: "矽递科技联系信息" },
        href: "https://www.seeedstudio.com.cn/contacts",
      },
    ],
  },
  "shenzhen-light-show": {
    about: { en: "Futian’s skyline turns into a coordinated light display across more than 40 buildings. See it up close from Civic Center Square or from the hilltop at Lianhua Mountain Park.", zh: "福田中心区四十多栋楼宇联动播放灯光表演。可到市民中心广场近看，也可上莲花山远眺。" },
    address: { en: "Civic Center Square, Futian", zh: "福田区市民中心广场" },
    transit: { en: "Lines 2 or 4 to Civic Center for the plaza. Lines 3 or 4 to Children’s Palace for Lianhua Mountain Park.", zh: "看广场场次可乘地铁 2、4 号线至市民中心站。去莲花山可乘 3、4 号线至少年宫站。" },
    hours: { en: "Usually Friday and Saturday evenings and major holidays. The guide lists typical start times of 19:00, 20:00, and 21:00 from November to March, and 19:30, 20:30, and 21:30 from April to October. Shows last about 15 minutes.", zh: "通常安排在周五、周六晚及主要节假日。指南所列常规场次为 11 月至次年 3 月 19:00、20:00、21:00，4–10 月 19:30、20:30、21:30，每场约 15 分钟。" },
    admission: { en: "Free. Reserve designated Civic Center viewing areas through the 福田中心区夜景灯光预约导引服务 WeChat mini-program. The Lianhua Mountain summit is open without a show reservation.", zh: "免费。市民中心指定观演区通过微信小程序「福田中心区夜景灯光预约导引服务」预约。莲花山山顶无需表演预约。" },
    tips: [
      { en: "Check the current show schedule and reservation availability in the mini-program. Weather and maintenance can affect performances.", zh: "出发前可在小程序查看当期场次和余位。天气及设备检修可能影响演出。" },
    ],
    related: ["lianhua-mountain", "ping-an-observation"],
    references: [
      {
        label: { en: "Futian viewing and reservation information", zh: "福田区观演及预约说明" },
        href: "https://www.szft.gov.cn/en/news/news/content/post_13003572.html",
      },
    ],
  },
  "ping-an-observation": {
    about: { en: "Free Sky is the 116th-floor observation deck of Ping An Finance Center, around 547 metres above ground. It has a glass viewing ledge and a 360° panorama of Futian, with views toward Hong Kong on clear days.", zh: "云际观光层在平安金融中心 116 层，距地面约 547 米，设有玻璃观景台。可 360° 俯瞰福田，晴天能望向香港。" },
    address: { en: "116th floor, Ping An Finance Center, 5033 Yitian Road, Futian", zh: "福田区益田路 5033 号平安金融中心 116 层云际观光层" },
    transit: { en: "Line 1 to Shopping Park, Exit D.", zh: "地铁 1 号线购物公园站 D 口。" },
    hours: { en: "The venue lists 10:00–20:00 daily, with last entry at 19:15.", zh: "场馆公布每日 10:00–20:00 开放，19:15 停止入场。" },
    admission: { en: "Ticketed. The guide quotes about ¥200 at the door and around ¥180 for some advance bookings. Bring ID.", zh: "需购票。指南所列现场成人票约 200 元，部分预售票约 180 元。请携带身份证件。" },
    tips: [
      { en: "Visit on a clear day for the widest view. Lianhua Mountain Park offers a free skyline viewpoint nearby.", zh: "天气晴朗时视野更开阔。附近莲花山公园也有免费观景点。" },
    ],
    related: ["lianhua-mountain", "shenzhen-light-show"],
    references: [
      {
        label: { en: "Free Sky visitor information", zh: "云际观光层到访说明" },
        href: "https://w000007.tabccc.com/trip-cn.html?id=6017",
      },
      {
        label: { en: "Advance tickets", zh: "预订门票" },
        href: "https://www.klook.com/activity/10507-ping-an-financial-center-in-shenzhen-guangdong/",
      },
    ],
  },
  "sz-science-tech-museum-guangming": {
    about: { en: "Zaha Hadid Architects designed the Guangming museum’s spaceship-like building. Its more than 950 interactive exhibits explore digital technology, communications, and the way inventions change daily life. Allow half a day or more.", zh: "光明馆的飞船形建筑由扎哈·哈迪德建筑事务所设计，设有 950 多个互动展项，涵盖数字技术、通信和发明如何改变生活。可预留半天或更久。" },
    address: { en: "Shenzhen Science & Technology Museum, Guangming", zh: "光明区深圳科学技术馆" },
    transit: { en: "Line 6 to Guangming, Exit C or D. Follow the second-floor footbridge to the museum. From central Shenzhen, allow about 1–1½ hours for the journey.", zh: "地铁 6 号线光明站 C 或 D 口，经二层连廊到馆。从深圳市中心出发约需 1–1.5 小时。" },
    hours: { en: "Tue–Fri 10:00–17:00. Weekends and public holidays 09:30–18:00. Closed on Mondays except public holidays.", zh: "周二至周五 10:00–17:00，周末及法定节假日 09:30–18:00。周一闭馆，法定节假日除外。" },
    admission: { en: "Reserve a real-name ticket through the 深圳科学技术馆 WeChat mini-program or a ticketing partner. The published cap for standard adult admission is ¥50.", zh: "通过微信小程序「深圳科学技术馆」或购票平台实名购票。公布的标准成人票指导价上限为 50 元。" },
    tips: [
      { en: "Bring the same ID you used to book.", zh: "请携带购票时使用的同一证件。" },
    ],
    references: [
      {
        label: { en: "Shenzhen ticket pricing notice", zh: "深圳市门票定价通知" },
        href: "https://fgw.sz.gov.cn/gkmlpt/content/12/12151/post_12151806.html",
      },
      {
        label: { en: "Museum tickets", zh: "科学技术馆门票" },
        href: "https://www.klook.com/en-US/activity/195648-shenzhen-science-and-technology-museum-new-site-admission-ticket/",
      },
    ],
  },
  "nantou-ancient-town": {
    about: { en: "Nantou grew from a county seat founded around 1,700 years ago into a district of historic gates, exhibition rooms, independent cafés, and design shops.", zh: "南头从约 1700 年前的县治发展为今天的古城街区，可逛城门、展馆、独立咖啡店和设计商铺。" },
    address: { en: "Nantou Ancient Town, Nanshan. The map pin is at the South Gate.", zh: "南山区南头古城南门" },
    transit: { en: "Line 12 to Nantou Ancient City. Line 1 also serves Taoyuan, Exit B, and Daxin within walking distance.", zh: "地铁 12 号线南头古城站。也可在 1 号线桃园站 B 口或大新站下车步行。" },
    hours: { en: "Streets are open throughout the day. Shops commonly open about 10:00–22:00. Heritage rooms are often 10:00–17:00 and closed Monday.", zh: "街巷全天可逛。商铺常见营业时间约 10:00–22:00，部分历史展馆约 10:00–17:00 开放、周一闭馆。" },
    admission: { en: "Free to walk around. The Old City Museum is free when open.", zh: "街区可免费游览，南头古城博物馆开放时可免费参观。" },
    tips: [
      { en: "Start with the Old City Museum. For a gadget stop in the old lanes, look for the Z.Pilot 黑科技旗舰店.", zh: "可从南头古城博物馆逛起。想看新奇数码设备，可去街巷里的 Z.Pilot 黑科技旗舰店。" },
    ],
  },
  "oct-loft": {
    about: { en: "Former industrial buildings house galleries, independent shops, bakeries, and cafés. The lanes also host T-Street markets and temporary exhibitions.", zh: "旧厂房里有画廊、独立店铺、面包店和咖啡馆，园区还会举办 T 街市集及临时展览。" },
    address: { en: "OCT-LOFT Creative Culture Park, Nanshan", zh: "南山区华侨城创意文化园" },
    transit: { en: "Line 1 to Qiaocheng East, Exit A, or Line 2 to Qiaocheng North, Exit B.", zh: "地铁 1 号线侨城东站 A 口，或 2 号线侨城北站 B 口。" },
    hours: { en: "Outdoor lanes are open throughout the day. Galleries often open Tue–Sun around 10:00–17:30. Café hours vary.", zh: "户外街区全天可逛。画廊通常周二至周日约 10:00–17:30 开放，咖啡馆营业时间各异。" },
    tips: [
      { en: "Leave time to explore both sections of the park. Weekends are busiest.", zh: "可预留时间逛园区南北两区，周末人流较多。" },
    ],
    related: ["gee-coffee-oct-loft"],
  },
  "zhongshuge-oh-bay": {
    about: { en: "The OH Bay bookstore is known for a red spiral of bookshelves beneath a mirrored ceiling. There is also a café corner inside.", zh: "欢乐港湾这家钟书阁以红色螺旋书架和镜面天花板闻名，店内还设有咖啡区。" },
    address: { en: "Unit L1-021, East Waterfront, OH Bay, Bao’an", zh: "宝安区欢乐港湾东岸 L1-021 钟书阁" },
    transit: { en: "Line 5 to Linhai, Exit B1 or B2. The bookstore is around five minutes away on foot.", zh: "地铁 5 号线临海站 B1 或 B2 口，步行约 5 分钟到店。" },
    hours: { en: "Usually opens around 10:00. The guide lists closing around 22:00–23:00.", zh: "通常约 10:00 开门，指南记录闭店时间约 22:00–23:00。" },
    admission: { en: "Free to enter. Books and café items are sold separately.", zh: "免费进店，书籍和咖啡另购。" },
    related: ["bay-glory-ferris-wheel"],
  },
  "bay-glory-ferris-wheel": {
    about: { en: "The 128-metre Bay Glory wheel stands at the east end of OH Bay’s waterfront. Its enclosed capsules look across Qianhai Bay and the Bao’an skyline.", zh: "高 128 米的湾区之光摩天轮位于欢乐港湾海滨东端，封闭式轿厢可俯瞰前海湾和宝安天际线。" },
    address: { en: "Bay Glory Ferris Wheel, OH Bay East Waterfront, Bao’an", zh: "宝安区欢乐港湾东岸湾区之光摩天轮" },
    transit: { en: "Line 5 to Linhai, Exit B1 or B2, then follow the waterfront signs.", zh: "地铁 5 号线临海站 B1 或 B2 口，按海滨指示前往。" },
    admission: { en: "The waterfront is free to visit. A standard adult ride is typically ¥150, with holiday pricing and concession tickets listed by the operator.", zh: "海滨园区可免费游览。摩天轮常规成人票约 150 元，节假日价格和优惠票以运营方公布为准。" },
    tips: [
      { en: "Allow about half an hour for the ride. Ticket checks generally stop 30 minutes before closing, and wind or maintenance can affect service.", zh: "一圈约半小时。通常在停运前 30 分钟停止检票，风力和检修可能影响运营。" },
    ],
    related: ["zhongshuge-oh-bay"],
    references: [
      {
        label: { en: "Bay Glory ticket information", zh: "摩天轮门票信息" },
        href: "https://m.ly.com/scenery_1/detail?sceneryId=682841",
      },
    ],
  },
  "gangxia-north-station": {
    about: { en: "The central atrium of this metro interchange is called the Eye of Shenzhen. The spiral structure draws daylight down into the concourse, which also connects to underground shops.", zh: "岗厦北枢纽的中心中庭被称为「深圳之眼」。螺旋结构把自然光引入站厅，站厅还连着地下商业空间。" },
    address: { en: "Gangxia North metro station, main concourse, Futian", zh: "福田区岗厦北地铁站中央站厅" },
    transit: { en: "Take Lines 2, 10, 11, or 14 to Gangxia North. Look for the central concourse and its skylight.", zh: "乘地铁 2、10、11 或 14 号线至岗厦北，往中央站厅找天窗。" },
    hours: { en: "During metro operating hours.", zh: "随地铁运营时间开放。" },
    related: ["huaqiangbei-street"],
  },
  "engineai-experience": {
    about: { en: "EngineAI’s UpperHills showroom presents its humanoid robots. The Shenzhen company also develops the humanoid competition known as Ultimate Robot Knock-out Legend.", zh: "众擎深业上城展厅展示其人形机器人。这家深圳公司也参与打造人形机器人格斗赛事。" },
    address: { en: "Level 2, UpperHills, Futian", zh: "福田区深业上城 L2 众擎机器人体验店" },
    transit: { en: "Head to UpperHills and follow signs to Level 2. A taxi is useful if you want to avoid the walk from the nearest metro station.", zh: "到深业上城后按指引上二层。如果想少走地铁到商场的路，可打车前往。" },
    tips: [
      { en: "Ask staff about the day’s robot demonstrations.", zh: "想看演示，可向店员询问当天安排。" },
    ],
    related: ["nio-house-futian", "robotuo-sz-robox"],
  },
  "future-era-robot-6s": {
    about: { en: "This robotics storefront near the Robot Theatre displays robots and offers service counters. The humanoid police robot sometimes associated with Galaxy WORLD is an occasional sight.", zh: "这家机器人门店靠近机器人剧场，有机器人展品和服务柜台。星河 WORLD 偶尔可见宣传中提到的人形警务机器人。" },
    address: { en: "Level 1 near the Robot Theatre, Galaxy WORLD COCO Park, Bantian", zh: "龙岗区坂田星河 WORLD · COCO Park 一层，近机器人剧场" },
    transit: { en: "Line 10 to Yabao.", zh: "地铁 10 号线雅宝站。" },
    hours: { en: "The guide suggests visiting between 10:00 and 21:00. Demonstration times vary.", zh: "指南建议在 10:00–21:00 到访，演示时间随现场安排。" },
    admission: { en: "Public storefront.", zh: "门店对公众开放。" },
  },
  "talent-park-robot-barista": {
    about: { en: "At the central-plaza kiosk, an AI² Robotics humanoid handles cups and operates the machine for coffee and ice cream orders.", zh: "中心广场的爱宝智魔方小亭由 AI² Robotics 人形机器人操作机器和杯子，制作咖啡或冰淇淋。" },
    address: { en: "AI² Robotics kiosk, central plaza of Shenzhen Talent Park", zh: "深圳人才公园中心广场爱宝智魔方" },
    transit: { en: "Line 13 to Talent Park, Exit B2.", zh: "地铁 13 号线人才公园站 B2 口。" },
    tips: [
      { en: "Scan the kiosk’s code to order, then watch the preparation. The guide estimates around two minutes per item.", zh: "扫描小亭二维码下单后可观看制作过程。指南估计每份约需两分钟。" },
    ],
    related: ["talent-park-meituan-drones", "shenzhen-talent-park"],
  },
  "robotuo-sz-robox": {
    about: { en: "Robotuo hosts an open robotics community and a showroom in Nanshan’s Robot Valley. Visits can include service robots, humanoids, robot dogs, and the components that make them work.", zh: "Robotuo 在南山机器人谷运营开放的机器人社区和展厅。参观可看到服务机器人、人形机器人、机器狗及其核心部件。" },
    address: { en: "Nanshan Zhigu Tower, 3169 Shahe West Road, Xili, Nanshan", zh: "南山区西丽街道沙河西路 3169 号南山智谷大厦" },
    transit: { en: "Line 7 to Chaguang, Exit B.", zh: "地铁 7 号线茶光站 B 口。" },
    admission: { en: "Book ahead for a hosted showroom visit. Public community events are another option.", zh: "展厅参观需提前预约，也可关注社区公开活动。" },
    tips: [
      { en: "Tell Robotuo which robots or applications you want to see when you request a slot.", zh: "申请参观时，可向 Robotuo 说明你想看的机器人或应用场景。" },
    ],
    related: ["engineai-experience", "future-era-robot-6s"],
    references: [
      {
        label: { en: "Robot Valley showroom and booking", zh: "机器人谷展厅与预约" },
        href: "https://www.szrobotvalley.com/en/showroom",
      },
      {
        label: { en: "Showroom location", zh: "展厅位置" },
        href: "https://www.gdhmo.gov.cn/ygadwqdt/content/post_122811.html",
      },
    ],
  },
  "blend-cafe-yannan": {
    about: blendAbout,
    address: { en: "Shop 103B, Buildings A–B, Fuyiyaju, 31 Zhenhua Road, Futian", zh: "福田区华强北振华路 31 号富怡雅居 A–B 栋一层 103B" },
    transit: { en: "Line 2 to Yannan, Exit B. The café is about 50 metres away.", zh: "地铁 2 号线燕南站 B 口，步行约 50 米。" },
    hours: { en: "The branch lists 08:00–18:00 daily.", zh: "门店公布每日 08:00–18:00 营业。" },
    related: ["huaqiangbei-street", "blend-cafe-one-avenue"],
    references: [
      {
        label: { en: "Yannan branch listing", zh: "燕南店门店信息" },
        href: "https://www.openrice.com.cn/zh/shenzhen/r-blend%E5%92%96%E5%95%A1%E9%83%A8%E8%90%BD-%E8%8F%AF%E5%BC%B7%E5%8C%97-%E8%A5%BF%E5%BC%8F-r5689659",
      },
    ],
  },
  "blend-cafe-one-avenue": {
    about: blendAbout,
    address: { en: "Level 1, One Avenue, 348 Fuhua 1st Road, Futian", zh: "福田区福华一路 348 号 One Avenue 卓悦中心 L1 层" },
    transit: { en: "Use Gangxia on Line 1 or Gangxia North on Lines 2, 10, 11, and 14. Follow signage for One Avenue.", zh: "地铁 1 号线岗厦站，或 2、10、11、14 号线岗厦北站，按卓悦中心标识前往。" },
    related: ["gangxia-north-station", "blend-cafe-yannan"],
    references: [
      {
        label: { en: "One Avenue branch listing", zh: "卓悦中心店信息" },
        href: "https://www.amap.com/place/B0I32HJRVE",
      },
    ],
  },
  "blend-cafe-chegongmiao": {
    about: blendAbout,
    address: { en: "Shop 1C102, Building 213, Tairan Industrial Zone, Tairan 6th Road, Futian", zh: "福田区车公庙泰然六路泰然工业区 213 栋一层 1C102 号铺" },
    transit: { en: "Take the metro to Chegongmiao and walk to Building 213 in the Tairan Industrial Zone.", zh: "乘地铁至车公庙站，步行到泰然工业区 213 栋。" },
    hours: { en: "The branch lists 08:00–18:00 daily.", zh: "门店公布每日 08:00–18:00 营业。" },
    related: ["blend-cafe-one-avenue"],
    references: [
      {
        label: { en: "Chegongmiao branch listing", zh: "车公庙店信息" },
        href: "https://coffeemap.city/shop/blend-coffee-tribe-che-gong-miao",
      },
    ],
  },
  "blend-cafe-hanjing": {
    about: blendAbout,
    address: { en: "Shop 306, Level 3, Hanjing Finance Center, 9968 Shennan Avenue, Nanshan", zh: "南山区深南大道 9968 号汉京金融中心 3 层 306 号铺" },
    hours: { en: "The branch lists 08:00–17:00 daily.", zh: "门店公布每日 08:00–17:00 营业。" },
    related: ["blend-cafe-nanshan"],
    references: [
      {
        label: { en: "Hanjing Finance Center branch listing", zh: "汉京金融中心店信息" },
        href: "https://coffeemap.city/shop/blend-coffee-tribe-hanjing-finance-center",
      },
    ],
  },
  "blend-cafe-nanshan": {
    about: blendAbout,
    address: { en: "Shop 101, Donghua Holiday Apartment, Haide 2nd Road, Nanshan", zh: "南山区海德二道东华假日公寓 101 号铺" },
    transit: { en: "Line 9 to Nanshan Book Mall. Walk toward Haide 2nd Road.", zh: "地铁 9 号线南山书城站，往海德二道方向步行。" },
    related: ["jd-mall-nanshan", "blend-cafe-hanjing"],
    references: [
      {
        label: { en: "Nanshan Book City branch listing", zh: "南山书城店信息" },
        href: "https://coffeemap.city/shop/blend-coffee-tribe-nanshan-book-city",
      },
    ],
  },
  "blend-cafe-sea-world": {
    about: blendAbout,
    address: { en: "Shop 115, Building 2, Times Plaza Phase II, 5 Taizi Road, Shekou", zh: "南山区蛇口太子路 5 号时代广场二期 2 号楼 115 铺" },
    transit: { en: "Lines 2 or 12 to Sea World, then walk to Taizi Road.", zh: "地铁 2 或 12 号线海上世界站，步行至太子路。" },
    related: ["blend-cafe-nanshan"],
  },
  "sanchi-coffee": {
    about: { en: "The café roasts its own beans and supplies some other Shenzhen cafés. It’s a quiet stop for filter coffee and beans to take home.", zh: "这家小咖啡馆自行烘豆，也向深圳其他咖啡店供豆，适合安静喝杯手冲或买咖啡豆带走。" },
    address: { en: "Shop 114, ground floor, Building 4, Bagualing Industrial Zone, Bagua 9th Street, Futian", zh: "福田区园岭街道鹏盛社区八卦九街八卦岭工业区 4 栋一楼 114 铺" },
    transit: { en: "Line 9 to Yuanling, Exit A.", zh: "地铁 9 号线园岭站 A 口。" },
    hours: { en: "Listed hours are about 10:00–18:00 on weekdays and 13:00–18:00 on weekends.", zh: "指南所列营业时间约为工作日 10:00–18:00，周末 13:00–18:00。" },
    tips: [
      { en: "Seating is limited, so plan for a short coffee stop if you are in a group.", zh: "店内座位不多，多人同行可安排为短暂停留。" },
    ],
    references: [
      {
        label: { en: "Baidu Maps listing", zh: "百度地图店铺信息" },
        href: "https://map.baidu.com/mobile/webapp/place/detail/uid=346333130ea9091835b06cd7/",
      },
      {
        label: { en: "Interview with Sanchi Coffee", zh: "三尺咖啡访谈" },
        href: "https://www.xiaoyuzhoufm.com/episode/6a0ee115e1eb34a939d690d5",
      },
      {
        label: { en: "Nearest metro exit", zh: "附近地铁出口" },
        href: "https://www.sohu.com/a/891872688_121124668",
      },
    ],
  },
  "muma-working-coffee": {
    about: { en: "The Garden Expo Park courtyard café has indoor and outdoor seating. Upstairs there’s a small library and work area.", zh: "园博园内的庭院咖啡馆设有室内外座位，楼上有小型图书区和办公区。" },
    address: { en: "Muma Working Coffee, inside Shenzhen Garden Expo Park, Futian", zh: "福田区深圳园博园内木嘛 workingcoffee" },
    transit: { en: "Line 1 to Qiaocheng East, Exit A. Allow about 10–15 minutes on foot into the park. The map pin marks the park’s south entrance.", zh: "地铁 1 号线侨城东站 A 口，步行约 10–15 分钟进入园区。地图标在园博园南门。" },
    hours: { en: "The guide lists about 10:00–20:00 on weekdays and 09:00–21:00 on weekends.", zh: "指南所列常规营业时间约为工作日 10:00–20:00，周末 09:00–21:00。" },
    tips: [
      { en: "You can still walk the park if the café is closed.", zh: "咖啡馆休息时也可在园内散步。" },
    ],
    related: ["yichi-garden-expo-park"],
  },
  "yichi-garden-expo-park": {
    about: { en: "This café sits inside the Garden Expo Park near garden paths and a lotus pond. The final stretch to the café is uphill with stairs.", zh: "这家咖啡馆开在园博园的花园步道和荷塘旁，最后一段要走上坡台阶。" },
    address: { en: "Yichi Garden, Shenzhen Garden Expo Park, Futian", zh: "福田区深圳园博园一尺花园" },
    transit: { en: "Line 2 to Qiaoxiang, Exit A, or Qiaocheng North, Exit B. Allow about 20 minutes to walk in. A taxi can shorten the approach, with an uphill walk at the end.", zh: "地铁 2 号线侨香站 A 口或侨城北站 B 口，入园步行约 20 分钟。打车可缩短路程，最后仍需步行上坡。" },
    hours: { en: "The guide reports weekday hours of about 10:00–21:00.", zh: "指南所列工作日营业时间约 10:00–21:00。" },
    related: ["muma-working-coffee"],
  },
  "gee-coffee-oct-loft": {
    about: { en: "Gee Coffee Roasters is a specialty coffee shop and roaster in OCT-LOFT’s north section. Stop for a pour-over or pick up beans while exploring the creative park.", zh: "Gee Coffee Roasters 是华侨城创意文化园北区的精品咖啡烘焙店，逛园区时可来喝手冲或买咖啡豆。" },
    address: { en: "Gee Coffee Roasters, north section of OCT-LOFT, Nanshan", zh: "南山区华侨城创意文化园北区 Gee Coffee Roasters" },
    transit: { en: "Line 2 to Qiaocheng North, Exit B.", zh: "地铁 2 号线侨城北站 B 口。" },
    related: ["oct-loft"],
  },
  "akimbo-xili-design-commune": {
    about: { en: "Akimbo’s Xili branch is a café and informal workspace at the Design Commune. The interior has featured Porsche cars on display.", zh: "Akimbo 西丽店在设计公社，可喝咖啡、短时办公，店内曾陈列保时捷汽车。" },
    address: { en: "Akimbo, Vanke Design Commune, Xili, Nanshan", zh: "南山区西丽万科云城设计公社 Akimbo 西丽店" },
    transit: { en: "Line 13 to Shigu, Exit B.", zh: "地铁 13 号线石鼓站 B 口。" },
    related: ["chaihuo-makerspace"],
  },
  "lianhua-mountain": {
    about: { en: "The summit plaza around the Deng Xiaoping statue overlooks Civic Center and the Futian skyline. The walk up takes around 30 minutes and is a good spot for sunrise or an evening light show.", zh: "邓小平雕像所在的山顶广场可俯瞰市民中心和福田天际线。上山约需 30 分钟，适合看日出或远眺晚间灯光秀。" },
    address: { en: "Lianhua Mountain Park, Futian. The map pin is by Kite Square.", zh: "福田区莲花山公园风筝广场" },
    transit: { en: "Lines 3 or 4 to Children’s Palace for the south gate, or walk from Civic Center.", zh: "地铁 3 或 4 号线少年宫站前往南门，也可从市民中心步行。" },
    admission: { en: "Free public park.", zh: "公共公园免费开放。" },
    related: ["shenzhen-light-show", "ping-an-observation"],
  },
  "xiangmi-park": {
    about: { en: "Xiangmi Park has gardens, lakes, and shaded paths. The guide also identifies a Meituan drone-delivery stop within the park.", zh: "香蜜公园有花园、湖泊和有树荫的步道，指南还提到园中有美团无人机配送取餐点。" },
    address: { en: "Xiangmi Park, Futian", zh: "福田区香蜜公园" },
    transit: { en: "Line 7 to Nonglin, Exit C.", zh: "地铁 7 号线农林站 C 口。" },
    tips: [
      { en: "Use Meituan to check whether the park pickup point is serving orders that day.", zh: "想用无人机配送时，可在美团查看当天取餐点是否服务。" },
    ],
    related: ["xiangmihu-apec-venue", "talent-park-meituan-drones"],
  },
  "xiangmihu-apec-venue": {
    about: { en: "Shenzhen International Exchange Center is part of the Xiangmihu conference district. The surroundings are a stop for seeing the area that hosted international meetings in 2026.", zh: "深圳国际交流中心位于香蜜湖会展片区，周边可看看 2026 年举办国际会议的地区。" },
    address: { en: "Shenzhen International Exchange Center, Xiangmihu, Futian", zh: "福田区香蜜湖深圳国际交流中心" },
    transit: { en: "Line 2 to Xiangmei North, Exit B1, or Line 9 to Xiangmei, Exit D.", zh: "地铁 2 号线香梅北站 B1 口，或 9 号线香梅站 D 口。" },
    tips: [
      { en: "Plan a walk through the public areas. Access to the conference buildings depends on events and opening arrangements.", zh: "可在周边公共区域步行，会议建筑能否进入视活动和开放安排而定。" },
    ],
    related: ["xiangmi-park"],
  },
  "shenzhen-bay-park": {
    about: { en: "The roughly 15-kilometre waterfront promenade looks toward Hong Kong and has space for walking, running, cycling, and kite flying. The western bridge end is a sunset spot.", zh: "约 15 公里的海滨步道面向香港，可散步、跑步、骑车和放风筝，靠西侧大桥的一段适合看日落。" },
    address: { en: "Shenzhen Bay Park waterfront. The map pin is near Exit D2 of Shenzhen Bay Park Station.", zh: "深圳湾公园地铁站 D2 口" },
    transit: { en: "Line 9 to Shenzhen Bay Park for the marked entrance. Line 2 stops at Wanxia and Haiyue near central stretches of the promenade.", zh: "标注入口可乘地铁 9 号线至深圳湾公园站。去步道中段也可乘 2 号线至湾厦站或海月站。" },
    admission: { en: "Free to visit. Bike rentals are paid separately.", zh: "免费游览，共享单车另行计费。" },
    tips: [
      { en: "Scan a Hello Bike or Meituan code to rent a bike where cycles are available.", zh: "有车时可用哈啰或美团扫码租共享单车。" },
    ],
    related: ["dji-flagship-store", "shenzhen-talent-park"],
  },
  "shenzhen-talent-park": {
    about: { en: "This Nanshan waterfront park has walking and running paths around the lake and views of the Shenzhen Bay skyline. It is also home to a drone-food pickup cabinet and a robot coffee kiosk.", zh: "南山这座滨水公园有环湖步道和跑步路线，可看深圳湾天际线。园内还有无人机外卖取餐柜和机器人咖啡亭。" },
    address: { en: "Shenzhen Talent Park, Nanshan", zh: "南山区深圳人才公园" },
    transit: { en: "Line 13 to Talent Park, Exit B1.", zh: "地铁 13 号线人才公园站 B1 口。" },
    admission: { en: "Free public park.", zh: "公共公园免费开放。" },
    tips: [
      { en: "A morning walk or run pairs well with the nearby Xiaomi headquarters flagship and INNO100.", zh: "清晨散步或跑步后，可顺路逛小米总部旗舰店和 INNO100。" },
    ],
    related: ["talent-park-meituan-drones", "talent-park-robot-barista", "inno100"],
  },
  "wutong-mountain": {
    about: { en: "The main peak, Da Wutong, is 943.7 metres high. Stone stairways and wooded trails climb toward viewpoints over Luohu, Hong Kong, and Daya Bay on clear days.", zh: "主峰大梧桐海拔 943.7 米。石阶与林间小径通向观景点，晴天可望见罗湖、香港和大亚湾。" },
    address: { en: "North Gate, Wutong Mountain, Luohu", zh: "罗湖区梧桐山北门" },
    transit: { en: "A taxi to the North Gate is the simplest arrival. The through-hike finishes near Liantang, where you can take the metro.", zh: "打车到北门较方便。穿越路线终点在莲塘附近，可从那里乘地铁。" },
    tips: [
      { en: "A suggested route is North Gate → Haohan Slope (好汉坡) → Da Wutong → Xiao Wutong → Liantang. Allow about 4½ hours for roughly 7.4 km and start early.", zh: "建议路线为北门 → 好汉坡 → 大梧桐 → 小梧桐 → 莲塘，全程约 7.4 公里，预留约 4.5 小时，宜早出发。" },
    ],
    related: ["fairy-lake-botanical-garden"],
  },
  "fairy-lake-botanical-garden": {
    about: { en: "Fairy Lake Botanical Garden sits at the foot of Wutong Mountain. The grounds include lakes, themed plant collections, and the area around Hongfa Temple.", zh: "仙湖植物园位于梧桐山脚下，有湖泊、专类植物园和弘法寺周边游览区。" },
    address: { en: "Fairy Lake Botanical Garden, Luohu", zh: "罗湖区深圳仙湖植物园" },
    transit: { en: "Lines 2 or 8 to Xianhu Road, Exit C3, then walk to the gate.", zh: "地铁 2 或 8 号线仙湖路站 C3 口，步行到园门。" },
    hours: { en: "The guide lists park hours of about 06:00–21:30 and ticketed entry around 08:00–18:00.", zh: "指南所列园区开放时间约 06:00–21:30，售票入园约 08:00–18:00。" },
    admission: { en: "Daytime adult admission is about ¥15. Use the official 深圳市仙湖植物园 or 美丽深圳 WeChat accounts, or search for the 仙湖植物园入园预约 mini-program.", zh: "日间成人票约 15 元。可在「深圳市仙湖植物园」或「美丽深圳」官方微信公众号购票，也可搜索小程序「仙湖植物园入园预约」。" },
    related: ["wutong-mountain"],
  },
  "gangwan-yihao-spa": {
    about: { en: "This southern Futian bathhouse combines a sauna and cold plunge with spa treatments and a dining area near Huanggang.", zh: "这家福田南部的水疗会靠近皇岗，提供桑拿、冷水池、护理和餐饮。" },
    address: { en: "Levels 1–2, Zhonggang City, 3004 Fuqiang Road, Futian", zh: "福田区福强路 3004 号中港城一、二层港湾一号美食水疗会" },
    transit: { en: "A taxi to Zhonggang City is a convenient option. Show the venue name to the driver.", zh: "可打车到中港城，向司机出示门店中文名。" },
    tips: [
      { en: "Bring your passport and ask the front desk which services are included in the entry price.", zh: "请携带护照，并向前台确认入场价包含哪些项目。" },
    ],
    related: ["shuiguo-plus-shenzhen", "tangqi-tenz-futian"],
  },
  "shuiguo-plus-shenzhen": {
    about: { en: "The Futian flagship combines bathing, relaxation areas, and a buffet. It is the Shenzhen branch of Shuiguo+.", zh: "这家福田旗舰店将汤泉、休息区和自助餐结合，是水裹+在深圳的门店。" },
    address: { en: "13 Xinzhou 3rd Street, Futian", zh: "福田区新洲三街 13 号水裹+深圳旗舰店" },
    transit: { en: "Use Shawei metro station or take a taxi to Xinzhou 3rd Street.", zh: "可乘地铁到沙尾站，或打车至新洲三街。" },
    hours: { en: "The venue listing shows 24-hour opening.", zh: "门店列表标为全天 24 小时开放。" },
    tips: [
      { en: "Bring your passport. Ask the venue about pool options and what the buffet or entry package includes.", zh: "请携带护照，并向门店确认浴池设施、自助餐和入场套餐包含的内容。" },
    ],
    related: ["gangwan-yihao-spa", "tangqi-tenz-futian"],
    references: [
      {
        label: { en: "Shenzhen venue and operating information", zh: "深圳旗舰店到访与营业信息" },
        href: "https://sight.qunar.com/701281",
      },
    ],
  },
  "tangqi-tenz-futian": {
    about: { en: "This five-floor bathhouse near Futian Port has Japanese-inspired hot baths, lounges, and entertainment areas.", zh: "福田口岸附近的这家五层水疗会设有日式风格汤泉、休息区和娱乐设施。" },
    address: { en: "Levels 1–5, Gangcheng Huating podium, Guohua Road, Futian Port", zh: "福田口岸国花路港城华庭裙楼一至五层" },
    transit: { en: "Take the metro to Futian Checkpoint, then walk toward Guohua Road. A taxi can also drop you at the entrance.", zh: "坐地铁到福田口岸站后往国花路步行，也可打车到门口。" },
    hours: { en: "The Futian Port venue operates 24 hours.", zh: "福田口岸店 24 小时营业。" },
    tips: [
      { en: "Bring your passport for check-in. Confirm which baths and treatments are included in the ticket you choose.", zh: "请携带护照办理入场，并确认所选门票包含的汤泉和护理项目。" },
    ],
    related: ["gangwan-yihao-spa", "shuiguo-plus-shenzhen"],
    references: [
      {
        label: { en: "Futian Port venue and packages", zh: "福田口岸店及套餐" },
        href: "https://www.klook.com/zh-HK/activity/134172-tenz-spa-center-futian-port-store/",
      },
    ],
  },
};

export function relatedPlaceLinks(ids: readonly string[] | undefined, category?: Category) {
  return ids?.flatMap((id) => {
    const place = recommendations.find((item) => item.id === id);
    return place ? [{ name: place.name, href: withExploreCategory(`/explore/${id}`, category) }] : [];
  });
}
