import assert from "node:assert/strict";
import { test } from "node:test";
import { localizeListingText, localizeLocation, splitDescription, splitTitle } from "../lib/events/localize-text.ts";

test("a bilingual title keeps its session and fee qualifiers in the chosen language", () => {
  assert.deepEqual(splitTitle("机器人演示 / Robotics Demo · 上午场 / Morning Session"), {
    en: "Robotics Demo · Morning Session",
    zh: "机器人演示 · 上午场",
  });
  assert.deepEqual(splitTitle("【额外付费 / Extra Fee】激光切割 | Laser Cutting"), {
    en: "Laser Cutting · Extra Fee",
    zh: "激光切割 · 额外付费",
  });
});

test("extra spaces in a listing title do not break the translation or change the original", () => {
  const title = "REPPS × MU  BURPEE CHALLENGE  SHENZHEN EDITION ⚡";
  const record = localizeListingText({ title, description: null });
  assert.equal(record.original.title, title);
  assert.deepEqual(record.titles, {
    en: "REPPS × MU Burpee Challenge · Shenzhen Edition ⚡",
    zh: "REPPS × MU 波比跳挑战赛 · 深圳站 ⚡",
  });
});

test("archived original text stays intact when Markdown descriptions are split", () => {
  const original = {
    title: "Demo day / 演示日",
    description: "## Schedule\r\n\r\n- Builder demos\r\n\r\n---\r\n\r\n## 日程\r\n\r\n- 创客项目演示",
  };

  assert.deepEqual(localizeListingText(original), {
    original,
    titles: { en: "Demo day", zh: "演示日" },
    descriptions: { en: "## Schedule\n\n- Builder demos", zh: "## 日程\n\n- 创客项目演示" },
    translated: [],
  });
});

test("an interleaved description keeps each heading and its linked text in the right language", () => {
  const original = "## 费用 | Admission\n参加费用为 50 元。\nAdmission is ¥50.\n[活动登记](https://example.com/cn)\n[Register for the event](https://example.com/en)";
  assert.deepEqual(splitDescription(original), {
    en: "## Admission\nAdmission is ¥50.\n[Register for the event](https://example.com/en)",
    zh: "## 费用\n参加费用为 50 元。\n[活动登记](https://example.com/cn)",
  });
});

const refundNotice = "【**Refund deadline:** No refunds the day before the event.】\n\n【**退票提醒：活动前一天起不接受退款。**】";

test("a Sola listing with only a refund notice has no event description", () => {
  const original = { title: "Workshop", description: refundNotice };
  const record = localizeListingText(original);

  assert.equal(record.original.description, refundNotice);
  assert.deepEqual(record.descriptions, { en: null, zh: null });
});

test("adding a platform refund notice preserves an existing event translation", () => {
  const title = "Workshop";
  const description = "Bring a project to share.";
  const previous = {
    ...localizeListingText({ title, description }),
    descriptions: { en: description, zh: "带上你的项目来分享。" },
    translated: ["zh"],
  };
  const record = localizeListingText({ title, description: `${refundNotice}\n\n${description}` }, previous);

  assert.deepEqual(record.descriptions, previous.descriptions);
  assert.deepEqual(record.translated, ["zh"]);
});

test("a venue keeps its room identifier and shared building in both languages", () => {
  assert.deepEqual(localizeLocation("A Big Event Space, muShenzhen Hub / muShenzhen Hub · A 大舞台"), {
    en: "A Big Event Space, muShenzhen Hub",
    zh: "muShenzhen 主会场 · A 大舞台",
  });
  assert.deepEqual(localizeLocation("C 动手现场 / Workshop Room · muShenzhen Hub"), {
    en: "C Workshop Room, muShenzhen Hub",
    zh: "muShenzhen 主会场 · C 动手现场",
  });
});

test("a mixed-format address keeps the district and postal code in each language", () => {
  assert.deepEqual(localizeLocation("华侨城创意文化园, China, Guang Dong Sheng, Shen Zhen Shi, Nan Shan Qu, 创意文化园 邮政编码: 518053"), {
    en: "OCT-LOFT Creative Cultural Park, Nanshan District, Shenzhen, Guangdong, China 518053",
    zh: "广东省深圳市南山区华侨城创意文化园，518053",
  });
});

test("new venue labels can be split or shown once when the feed repeats the same name", () => {
  assert.deepEqual(localizeLocation("造物空间 ｜ Maker Space"), { en: "Maker Space", zh: "造物空间" });
  assert.deepEqual(localizeLocation("Studio 12 / Studio 12"), { en: "Studio 12", zh: null });
  assert.deepEqual(localizeLocation(null), { en: null, zh: null });
});
